// Cloudflare Turnstile check shown before the website. It covers the page (the page stays in place
// underneath, so search engines still see it) and is remembered for a day in this browser.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './HumanCheck.css';

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;
const STORE = 'mithson-human-check';
const REMEMBER_MS = 24 * 60 * 60 * 1000;

const passedRecently = () => {
  try { return Date.now() - Number(localStorage.getItem(STORE)) < REMEMBER_MS; } catch { return false; }
};

export default function HumanCheck() {
  const [open, setOpen] = useState(() => Boolean(SITE_KEY) && !passedRecently());
  const [failed, setFailed] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const root = document.getElementById('root');
    root.inert = true;
    document.body.style.overflow = 'hidden';
    let timer;
    let widget = null;
    let waited = 0;

    const letIn = (remember) => {
      if (remember) {
        try { localStorage.setItem(STORE, String(Date.now())); } catch { /* private browsing */ }
      }
      setOpen(false);
    };

    const draw = () => {
      window.lenis?.stop();
      if (!window.turnstile) {
        // an ad blocker or a poor connection must not close the website to a customer
        if ((waited += 200) > 10000) { letIn(false); return; }
        timer = setTimeout(draw, 200);
        return;
      }
      widget = window.turnstile.render(box.current, {
        sitekey: SITE_KEY,
        theme: 'light',
        callback: async (token) => {
          try {
            const reply = await fetch('/api/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token }) });
            if ((await reply.json()).ok) { letIn(true); return; }
            setFailed(true);
          } catch {
            letIn(false);
          }
        },
        'error-callback': (code) => {
          // 11xxxx means our own set-up is wrong (for example this address is not listed in Cloudflare)
          if (String(code).startsWith('11')) {
            console.error(`[verify] Turnstile set-up problem ${code}`);
            letIn(false);
          } else setFailed(true);
          return true;
        },
      });
    };

    if (!document.getElementById('turnstile-script')) {
      const script = document.createElement('script');
      script.id = 'turnstile-script';
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      document.head.appendChild(script);
    }
    timer = setTimeout(draw, 0);

    return () => {
      clearTimeout(timer);
      if (widget !== null) window.turnstile?.remove(widget);
      root.inert = false;
      document.body.style.overflow = '';
      window.lenis?.start();
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="human-check" role="dialog" aria-modal="true" aria-labelledby="human-check-title">
      <div className="human-check-card">
        <p className="human-check-brand">Mithson Sealing Solutions</p>
        <h2 id="human-check-title">Checking that you are a person</h2>
        <div ref={box} className="human-check-widget" />
        {failed && (
          <div role="alert">
            <p>The check did not pass.</p>
            <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Try again</button>
          </div>
        )}
        <p className="human-check-help">Trouble getting in? Email <a href="mailto:sales@mithson.com">sales@mithson.com</a></p>
      </div>
    </div>,
    document.body,
  );
}
