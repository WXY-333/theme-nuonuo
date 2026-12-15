// SPDX-License-Identifier: GPL-3.0-only
const endpoint = '/apis/api.link.halo.run/v1alpha1/link-applications';
export async function linksRequest(path, body, signal) {
  let response;
  try {
    response = await fetch(endpoint + path, {
      method: 'POST',
      credentials: 'same-origin',
      cache: 'no-store',
      signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error('网络连接失败，请稍后重试。');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const hints = {
      404: '暂未开放友链申请。请站长安装链接管理 2.5.0，并在插件的「友链申请」中开启「启用友链申请」和「允许访客提交」。',
      403: '申请暂不可用，请检查验证码并重新尝试。',
      409: '这个网站已经存在或正在审核，请勿重复申请。',
      429: '操作过于频繁，请稍后再试。',
      503: '申请服务暂不可用或待审核申请已满，请稍后再试。',
    };
    const detail =
      typeof data?.detail === 'string' && !/[<>]/.test(data.detail)
        ? data.detail.slice(0, 300)
        : '';
    throw new Error(hints[response.status] || detail || '提交失败，请检查填写内容后重试。');
  }
  if (!data || typeof data !== 'object') throw new Error('申请服务返回异常，请稍后重试。');
  return data;
}
export function resolveLinkSiteInfo(theme = {}, site = {}) {
  const values = theme.linksSiteInfo?.realNode || theme.linksSiteInfo || {};
  const clean = (value) => (typeof value === 'string' ? value.trim() : '');
  return [
    ['名称', clean(values.name) || clean(site.title)],
    ['地址', clean(values.url) || clean(site.url)],
    ['头像', clean(values.logo) || clean(site.logo)],
    ['描述', clean(values.description) || clean(theme.siteDescription) || clean(site.subtitle)],
    ['RSS', clean(values.rss)],
  ].filter(([, value]) => value);
}
export function openLinkApplication(options = {}) {
  if (document.getElementById('serenity-link-application')) return;
  const trigger = document.activeElement;
  const controller = new AbortController();
  // A regular overlay lets DOM-based custom cursors remain above the modal.
  // Native showModal() uses the browser top layer, above every z-index.
  const overlay = document.createElement('div');
  overlay.className = 'links-application-overlay';
  const dialog = document.createElement('dialog');
  dialog.id = 'serenity-link-application';
  dialog.className = 'links-application-dialog';
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'links-application-title');
  dialog.innerHTML = `<header><h2 id="links-application-title">申请友链</h2><button type="button" data-close aria-label="关闭申请表单">×</button></header>
    <p>填写你的网站信息，提交后由站长审核。</p>
    <form>
      <label>网站名称 *<input name="displayName" required maxlength="200" autocomplete="organization"></label>
      <label>网站地址 *<input name="url" type="url" required placeholder="https://example.com/" maxlength="2048"></label>
      <label>网站图标地址<input name="logo" type="url" placeholder="https://example.com/avatar.png" maxlength="2048"></label>
      <label>网站简介<textarea name="description" rows="2" maxlength="1000"></textarea></label>
      <label>联系邮箱<input name="email" type="email" autocomplete="email" maxlength="254"></label>
      <label>本站友链所在页面<input name="backlink" type="url" placeholder="https://example.com/links" maxlength="2048"></label>
      <label>RSS / Atom 地址（每行一个，可选）<textarea name="feeds" rows="2" maxlength="8000"></textarea></label>
      <div class="links-captcha-row"><label>验证码 *<input name="captchaCode" required autocomplete="off" maxlength="20"></label>
        <button type="button" data-captcha aria-label="刷新验证码">加载验证码</button></div>
      <p role="status" aria-live="polite" data-status></p>
      <button type="submit" data-submit disabled>提交申请</button>
    </form>`;
  overlay.append(dialog);
  document.body.append(overlay);
  const form = dialog.querySelector('form'),
    status = dialog.querySelector('[data-status]');
  const siteInfo = resolveLinkSiteInfo(options.theme, options.site);
  if (siteInfo.length) {
    const panel = document.createElement('section');
    panel.className = 'links-site-info';
    const title = document.createElement('h3');
    title.textContent = '本站信息（点击复制）';
    panel.append(title);
    for (const [label, value] of siteInfo) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'links-site-copy';
      const name = document.createElement('span');
      name.textContent = label;
      const text = document.createElement('span');
      text.textContent = value;
      const action = document.createElement('small');
      action.textContent = '复制';
      row.append(name, text, action);
      row.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(value);
          action.textContent = '已复制';
        } catch {
          status.textContent = '复制失败，请手动选择本站信息进行复制。';
        }
      });
      panel.append(row);
    }
    form.before(panel);
  }
  const captchaButton = dialog.querySelector('[data-captcha]'),
    submit = dialog.querySelector('[data-submit]');
  let challenge = null,
    expiresAt = 0,
    busy = false,
    loading = false;
  function message(value) {
    status.textContent = value;
  }
  async function refreshCaptcha(preserveMessage = false) {
    if (loading || busy || controller.signal.aborted) return;
    loading = true;
    challenge = null;
    submit.disabled = true;
    captchaButton.disabled = true;
    captchaButton.textContent = '加载中…';
    if (!preserveMessage) message('');
    try {
      const data = await linksRequest('/captcha', {}, controller.signal);
      if (
        typeof data.challengeId !== 'string' ||
        !/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(data.image || '')
      )
        throw new Error('验证码加载异常，请刷新重试。');
      challenge = data.challengeId;
      expiresAt = Date.now() + Number(data.expiresInSeconds || 120) * 1000;
      const image = document.createElement('img');
      image.src = data.image;
      image.alt = '申请验证码，点击刷新';
      captchaButton.replaceChildren(image);
      form.elements.captchaCode.value = '';
      submit.disabled = false;
    } catch (error) {
      if (!controller.signal.aborted) {
        message(error.message);
        captchaButton.textContent = '重试验证码';
      }
    } finally {
      loading = false;
      captchaButton.disabled = false;
    }
  }
  captchaButton.addEventListener('click', () => refreshCaptcha());
  dialog.querySelector('[data-close]').addEventListener('click', () => {
    if (!busy) dialog.close();
  });
  dialog.addEventListener('cancel', (event) => {
    if (busy) event.preventDefault();
  });
  const scrollContainers = [document.body, ...document.querySelectorAll('.theme .scroll')];
  const previousOverflow = scrollContainers.map((element) => element.style.overflow);
  scrollContainers.forEach((element) => {
    element.style.overflow = 'hidden';
  });
  const keydown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      if (!busy) dialog.close();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = [
      ...dialog.querySelectorAll(
        'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), a[href]',
      ),
    ].filter((element) => element.getClientRects().length);
    const first = focusable[0],
      last = focusable[focusable.length - 1];
    if (!first) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    if (
      !dialog.contains(document.activeElement) ||
      (event.shiftKey ? document.activeElement === first : document.activeElement === last)
    ) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  };
  document.addEventListener('keydown', keydown, true);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay && !busy) dialog.close();
  });
  dialog.addEventListener(
    'close',
    () => {
      controller.abort();
      overlay.remove();
      document.removeEventListener('keydown', keydown, true);
      scrollContainers.forEach((element, index) => {
        element.style.overflow = previousOverflow[index];
      });
      if (trigger?.isConnected)
        trigger.focus({
          preventScroll: true,
        });
    },
    {
      once: true,
    },
  );
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy || loading || !form.reportValidity()) return;
    if (!challenge || Date.now() >= expiresAt) {
      message('验证码已过期，请输入新的验证码。');
      await refreshCaptcha(true);
      return;
    }
    const values = new FormData(form),
      payload = {};
    for (const key of [
      'displayName',
      'url',
      'logo',
      'description',
      'email',
      'backlink',
      'captchaCode',
    ])
      payload[key] = String(values.get(key) || '').trim();
    payload.feedUrls = String(values.get('feeds') || '')
      .split(/\r?\n/)
      .map((value) => value.trim())
      .filter(Boolean);
    for (const value of [payload.url, payload.logo, payload.backlink, ...payload.feedUrls].filter(
      Boolean,
    )) {
      try {
        if (!/^https?:$/.test(new URL(value).protocol)) throw new Error();
      } catch {
        message('网站、图标、回链和订阅地址请填写完整的 HTTP 或 HTTPS 地址。');
        return;
      }
    }
    payload.challengeId = challenge;
    busy = true;
    submit.disabled = true;
    captchaButton.disabled = true;
    message('正在提交…');
    try {
      const result = await linksRequest('', payload, controller.signal);
      if (!result.id || !result.status) throw new Error('未能确认申请结果，请稍后联系站长。');
      form.replaceChildren();
      message('');
      const success = document.createElement('p');
      success.setAttribute('role', 'status');
      success.className = 'link-application-success';
      const mark = document.createElement('span');
      mark.className = 'link-application-success-mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = '✓';
      const copy = document.createElement('span');
      copy.textContent = '申请已提交，请等待站长审核。审核通过后会显示在友链列表中。';
      success.append(mark, copy);
      form.append(success);
    } catch (error) {
      if (!controller.signal.aborted) {
        message(error.message);
        busy = false;
        await refreshCaptcha(true);
      }
    } finally {
      busy = false;
      captchaButton.disabled = false;
    }
  });
  dialog.show();
  form.elements.displayName.focus({
    preventScroll: true,
  });
  refreshCaptcha();
}
