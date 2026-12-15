// SPDX-License-Identifier: GPL-3.0-only
const number = (value) =>
  value == null || String(value).trim() === '' || !Number.isFinite(Number(value))
    ? undefined
    : Number(value);
export function parseWeather(payload) {
  const result = payload?.results?.[0];
  const temperature = number(result?.now?.temperature);
  if (temperature === undefined) throw new Error('Invalid weather response');
  const now = result.now;
  return {
    temperature,
    apparent: number(now.feels_like),
    description: now.text?.trim() || '实时天气',
    code: number(now.code),
    updatedAt: result.last_update,
    timeZone: result.location?.timezone,
    location: result.location?.name?.trim(),
  };
}
export function weatherDetails(data, phase) {
  if (!data)
    return phase === 'unconfigured'
      ? '请配置天气密钥'
      : phase === 'error'
        ? '天气获取失败，请稍后重试'
        : '天气更新中';
  const temperature = data.apparent ?? data.temperature;
  const prefix = data.apparent === undefined ? '气温' : '体感';
  const feeling =
    temperature < 5
      ? `${prefix}寒冷`
      : temperature < 15
        ? `${prefix}清凉`
        : temperature <= 27
          ? `${prefix}舒适`
          : temperature <= 33
            ? `${prefix}偏热`
            : '注意防暑';
  const updatedAt = data.updatedAt ? new Date(data.updatedAt) : null;
  if (!updatedAt || Number.isNaN(updatedAt.getTime())) return feeling;
  let time;
  try {
    time = new Intl.DateTimeFormat('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: data.timeZone || 'Asia/Shanghai',
    }).format(updatedAt);
  } catch {
    time = new Intl.DateTimeFormat('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(updatedAt);
  }
  return `${time} 更新 · ${feeling}`;
}
export function createWeatherCard(React, jsx, config) {
  function Icon({ kind, ...props }) {
    const shapes = {
      location: ['M12 21s7-5 7-12a7 7 0 0 0-14 0c0 7 7 12 7 12Z', 'M12 6v6l4-4-4-2Z'],
      sun: [
        'M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
        'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
      ],
      partly: [
        'M12 2v2M5.2 5.2l1.4 1.4M20 12h2M17.4 6.6l1.4-1.4',
        'M16 13.1A4 4 0 1 0 10.9 8',
        'M6 21a4 4 0 1 1 .7-7.94A5 5 0 0 1 16 16h1a2.5 2.5 0 0 1 0 5H6Z',
      ],
      cloud: ['M6 18a4 4 0 1 1 .7-7.94A6 6 0 0 1 18.8 12a3 3 0 0 1-.8 6H6Z'],
      rain: [
        'M6 16a4 4 0 1 1 .7-7.94A6 6 0 0 1 18.8 10a3 3 0 0 1-.8 6',
        'M8 19l-1 3m6-3-1 3m6-3-1 3',
      ],
      snow: ['M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7', 'm8 4 4 4 4-4M8 20l4-4 4 4'],
      unknown: ['M6 18a4 4 0 1 1 .7-7.94A6 6 0 0 1 18.8 12a3 3 0 0 1-.8 6H6Z'],
    };
    return jsx.jsx('svg', {
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.8,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': true,
      ...props,
      children: shapes[kind].map((d, i) =>
        jsx.jsx(
          'path',
          {
            d,
          },
          i,
        ),
      ),
    });
  }
  return function WeatherCard({ className = '' }) {
    const location = config?.weatherLocation?.trim() || '杭州';
    const key = config?.weatherApiKey?.trim() || '';
    const enabled = config?.weatherEnabled !== false;
    const [state, setState] = React.useState({
      phase: key ? 'loading' : 'unconfigured',
      data: null,
    });
    const [clock, setClock] = React.useState(() => new Date());
    React.useEffect(() => {
      const timer = setInterval(() => setClock(new Date()), 60000);
      return () => clearInterval(timer);
    }, []);
    React.useEffect(() => {
      if (!enabled || !key) {
        setState({
          phase: 'unconfigured',
          data: null,
        });
        return;
      }
      let active = true,
        controller,
        timeout;
      const load = async () => {
        controller?.abort();
        clearTimeout(timeout);
        controller = new AbortController();
        timeout = setTimeout(() => controller.abort(), 12000);
        try {
          const url = new URL('https://api.seniverse.com/v3/weather/now.json');
          url.search = new URLSearchParams({
            key,
            location,
            language: 'zh-Hans',
            unit: 'c',
          }).toString();
          const response = await fetch(url, {
            cache: 'no-store',
            headers: {
              Accept: 'application/json',
            },
            signal: controller.signal,
          });
          if (!response.ok) throw new Error('Weather request failed');
          const data = parseWeather(await response.json());
          if (active)
            setState({
              phase: 'ready',
              data,
            });
        } catch {
          if (active)
            setState({
              phase: 'error',
              data: null,
            });
        } finally {
          clearTimeout(timeout);
        }
      };
      setState({
        phase: 'loading',
        data: null,
      });
      load();
      const refresh = setInterval(load, 600000);
      return () => {
        active = false;
        clearInterval(refresh);
        clearTimeout(timeout);
        controller?.abort();
      };
    }, [enabled, key, location]);
    if (!enabled) return null;
    const { data, phase } = state;
    const description =
      data?.description ||
      (phase === 'unconfigured' ? '天气未配置' : phase === 'error' ? '天气暂不可用' : '天气更新中');
    const code = data?.code;
    const kind =
      code === undefined || code === 99
        ? 'unknown'
        : code <= 3
          ? 'sun'
          : code <= 8
            ? 'partly'
            : code >= 21 && code <= 25
              ? 'snow'
              : code >= 10 && code <= 20
                ? 'rain'
                : 'cloud';
    const detail = weatherDetails(data, phase);
    return jsx.jsxs('section', {
      className: `archive-weather panel serenity-weather ${className}`.trim(),
      'aria-label': '实时天气',
      children: [
        jsx.jsxs('div', {
          className: 'weather-location',
          children: [
            jsx.jsxs('span', {
              children: [
                jsx.jsx(Icon, {
                  kind: 'location',
                  width: 19,
                  height: 19,
                }),
                jsx.jsx('strong', {
                  children: data?.location || location,
                }),
              ],
            }),
            jsx.jsx('time', {
              dateTime: clock.toISOString(),
              children: new Intl.DateTimeFormat('zh-CN', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
              }).format(clock),
            }),
          ],
        }),
        jsx.jsxs('div', {
          className: 'weather-current',
          children: [
            jsx.jsxs('div', {
              children: [
                jsx.jsx('strong', {
                  children: data ? `${Math.round(data.temperature)}°C` : '--°C',
                }),
                jsx.jsx('span', {
                  children: description,
                }),
              ],
            }),
            jsx.jsx(Icon, {
              kind,
              className: `weather-symbol is-${kind}`,
              width: 60,
              height: 60,
            }),
          ],
        }),
        jsx.jsx('div', {
          className: 'weather-detail',
          role: 'status',
          title: data
            ? `${data.updatedAt ? `接口数据更新时间：${data.updatedAt}；` : ''}冷暖提示根据${data.apparent === undefined ? '接口气温' : '接口体感温度'}计算`
            : undefined,
          children: detail,
        }),
      ],
    });
  };
}
