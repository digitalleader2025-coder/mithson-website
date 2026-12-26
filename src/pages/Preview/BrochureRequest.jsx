// The brochure request page (/request-brochure).
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { TEST_SITE_KEY, brochureErrors } from '../../content/brochureRequest';
import '../More/ConnectWithUs/ConnectWithUs.css';
import './Preview.css';

const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || (import.meta.env.DEV ? TEST_SITE_KEY : '');

// "mithson-oil-and-gas.pdf" -> "Mithson oil and gas"
const titleOf = (file) => file.replace(/\.pdf$/i, '').replace(/[-_]+/g, ' ').replace(/^./, (c) => c.toUpperCase());

const EMPTY = { name: '', email: '', phone: '', company: '', requirement: '', website: '' };

const FIELDS = [
  { name: 'name', label: 'Name', required: true, type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', required: true, type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone number', required: true, type: 'tel', autoComplete: 'tel', placeholder: '+91 98765 43210' },
  { name: 'company', label: 'Company name', type: 'text', autoComplete: 'organization' },
];

export default function BrochureRequest() {
  const product = useSearchParams()[0].get('product')?.slice(0, 100);
  const [form, setForm] = useState(() => ({ ...EMPTY, requirement: product ? `Brochure for ${product}` : '' }));
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [files, setFiles] = useState(null);
  const box = useRef(null);
  const widget = useRef(null);

  useEffect(() => {
    document.title = 'Request a brochure | Mithson Sealing Solutions';
    if (!SITE_KEY) { setMessage('Brochures are not available right now. Please email sales@mithson.com.'); return undefined; }
    let timer;
    const draw = () => {
      if (!window.grecaptcha?.render) { timer = setTimeout(draw, 200); return; }
      if (box.current && !box.current.hasChildNodes()) widget.current = window.grecaptcha.render(box.current, { sitekey: SITE_KEY });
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

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = brochureErrors(form);
    setErrors(found);
    if (Object.keys(found).length) { setMessage('Check the highlighted fields.'); return; }
    const captcha = widget.current === null ? '' : window.grecaptcha.getResponse(widget.current);
    if (!captcha) { setMessage('Please tick "I’m not a robot" and send again.'); return; }

    setSending(true);
    setMessage('');
    try {
      const reply = await fetch('/api/brochure', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, captcha }) });
      const result = await reply.json();
      if (reply.ok) { setFiles(result.files); return; }
      setErrors(result.fields ?? {});
      setMessage(result.error);
    } catch {
      setMessage('Your request could not be sent. Please check your connection and try again.');
    } finally {
      setSending(false);
      // each tick can be used once
      if (widget.current !== null) window.grecaptcha.reset(widget.current);
    }
  };

  return (
    <div className="page-wrapper preview-brochure">
      <div className="preview-brochure-card">
        {files ? (
          <div role="status">
            <h1>Your brochures are ready</h1>
            <p>Thank you, {form.name.trim()}. View or download them below. The links work for 10 minutes.</p>
            <ul className="preview-downloads">
              {files.map((f) => (
                <li key={f.name}>
                  <strong>{titleOf(f.name)}</strong>{' '}
                  <a className="btn btn-primary btn--sm" href={f.view} target="_blank" rel="noreferrer">View</a>{' '}
                  <a className="btn btn-ghost btn--sm" href={f.url}>Download</a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <h1>{product ? `${product} brochure` : 'Request our brochures'}</h1>
            <p>Fill in your details and download them straight away. Fields marked * are required.</p>
            <form onSubmit={submit} noValidate>
              {FIELDS.map(({ name, label, required, ...input }) => (
                <div className="form-group" key={name}>
                  <label className="form-label" htmlFor={`brochure-${name}`}>{label}{required ? ' *' : ' (optional)'}</label>
                  <input id={`brochure-${name}`} name={name} className="form-input" value={form[name]} onChange={change} required={required} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `brochure-${name}-error` : undefined} {...input} />
                  {errors[name] && <p className="form-error" id={`brochure-${name}-error`}>{errors[name]}</p>}
                </div>
              ))}
              <div className="form-group">
                <label className="form-label" htmlFor="brochure-requirement">Which sealing solution do you need? (optional)</label>
                <textarea id="brochure-requirement" name="requirement" className="form-input form-textarea" rows={3} maxLength={2000} value={form.requirement} onChange={change} />
              </div>
              <input type="text" name="website" value={form.website} onChange={change} className="preview-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div ref={box} className="preview-captcha" />
              {message && <p className="form-error" role="alert">{message}</p>}
              <button type="submit" className="btn btn-primary preview-submit" disabled={sending}>{sending ? 'Sending…' : 'Get the brochures'}</button>
              <p className="preview-privacy">Mithson uses these details to share the brochures and to contact you about your requirement.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
