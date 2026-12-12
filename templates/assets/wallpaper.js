export function selectWallpaper(config = {}, mobile = false) {
  const clean = value => typeof value === 'string' ? value.trim() : '';
  const attachment = mobile
    ? clean(config.mobileImage !== undefined ? config.mobileImage : config.mobileVideo)
    : clean(config.pcImage !== undefined ? config.pcImage : config.pcVideo);
  const api = clean(mobile ? config.mobileUrl : config.pcUrl) || (mobile ? 'https://api.elaina.cat/random/mobile' : 'https://api.elaina.cat/random/pc');
  if (!attachment) return {type: 'image', src: api, fallback: api};
  let pathname = attachment.split(/[?#]/)[0];
  try { pathname = decodeURIComponent(new URL(attachment, 'https://halo.invalid').pathname); } catch {}
  return {type: /\.(mp4|webm)$/i.test(pathname) ? 'video' : 'image', src: attachment, fallback: api};
}

export function createWallpaper(React, jsx) {
  return function Wallpaper({config, inner = false}) {
    const [mobile, setMobile] = React.useState(() => window.matchMedia('(max-width: 620px)').matches);
    const [failed, setFailed] = React.useState(false);
    const videoRef = React.useRef(null);
    const media = selectWallpaper(config, mobile);
    React.useEffect(() => {
      const query = window.matchMedia('(max-width: 620px)'), update = () => setMobile(query.matches);
      query.addEventListener('change', update); update();
      return () => query.removeEventListener('change', update);
    }, []);
    React.useEffect(() => setFailed(false), [media.src]);
    React.useEffect(() => {
      const video = videoRef.current;
      if (!video) return;
      const update = () => { if (document.hidden) video.pause(); else video.play().catch(() => {}); };
      document.addEventListener('visibilitychange', update); update();
      return () => { document.removeEventListener('visibilitychange', update); video.pause(); };
    }, [media.src, media.type, inner, failed]);
    const video = inner && media.type === 'video' && !failed;
    const image = media.type === 'image' && !failed ? media.src : media.fallback;
    return jsx.jsx('div', {className: `frame-wallpaper${inner ? ' frame-wallpaper-inner' : ''}`, 'aria-hidden': true,
      style: {backgroundImage: 'none'}, children: video
        ? jsx.jsx('video', {key: media.src, ref: videoRef, className: 'wallpaper-media', src: media.src, autoPlay: true, muted: true, loop: true, playsInline: true, preload: 'metadata', tabIndex: -1, onError: () => setFailed(true)})
        : jsx.jsx('img', {key: image, className: 'wallpaper-media', src: image, alt: '', decoding: 'async', onError: event => { if (image !== media.fallback) setFailed(true); else event.currentTarget.hidden = true; }})});
  };
}
