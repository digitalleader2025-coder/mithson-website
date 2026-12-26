// Google reCAPTCHA "I'm not a robot", used by every form. ref.current.token() reads it; reset() clears it.
import { useEffect, useImperativeHandle, useRef } from 'react';
import { TEST_SITE_KEY } from '../../content/brochureRequest';

const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || (import.meta.env.DEV ? TEST_SITE_KEY : '');
export const CAPTCHA_PROMPT = 'Please tick "I’m not a robot" and send again.';

export default function Captcha({ ref }) {
  const box = useRef(null);
  const widget = useRef(null);

  useImperativeHandle(ref, () => ({
    // with no key set, the server decides; the form is not blocked here
    token: () => (!SITE_KEY ? 'not-set' : widget.current === null ? '' : window.grecaptcha.getResponse(widget.current)),
    reset: () => { if (widget.current !== null) window.grecaptcha.reset(widget.current); },
  }), []);

  useEffect(() => {
    if (!SITE_KEY) return undefined;
    let timer;
    const draw = () => {
      if (!window.grecaptcha?.render) { timer = setTimeout(draw, 200); return; }
      if (!box.current || box.current.hasChildNodes()) return;
      // Google's normal box is 304px wide; narrower forms get the compact one
      const size = box.current.clientWidth < 304 ? 'compact' : 'normal';
      widget.current = window.grecaptcha.render(box.current, { sitekey: SITE_KEY, size });
    };
    if (!document.getElementById('recaptcha-script')) {
      const script = document.createElement('script');
      script.id = 'recaptcha-script';
      script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
      script.async = true;
      document.body.appendChild(script);
    }
    draw();
    return () => clearTimeout(timer);
  }, []);

  return <div ref={box} style={{ minHeight: 78, margin: '12px 0', maxWidth: '100%' }} />;
}
