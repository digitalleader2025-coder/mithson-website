// Brochure request form: rules shared by the browser and /api/brochure.
export const BROCHURE_RATE_LIMIT = 10; // requests allowed from one address per hour

// Google's published reCAPTCHA v2 test keys. They always pass and are used on localhost only.
export const TEST_SITE_KEY = '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';
export const TEST_SECRET_KEY = '6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const brochureLink = (product) => (product ? `/request-brochure?product=${encodeURIComponent(product)}` : '/request-brochure');

export const phoneDigits = (value) => String(value ?? '').replace(/\D/g, '');

/** Basic field checks. The server adds the temporary email and phone block lists. */
export function brochureErrors({ name, email, phone }) {
  const errors = {};
  const digits = phoneDigits(phone);
  if (String(name ?? '').trim().length < 2) errors.name = 'Enter your name.';
  if (!EMAIL_RE.test(String(email ?? '').trim())) errors.email = 'Enter a valid email address, like you@company.com.';
  if (!/^[\d\s()+.-]+$/.test(String(phone ?? '').trim()) || digits.length < 8 || digits.length > 15 || /^(\d)\1+$/.test(digits)) {
    errors.phone = 'Enter a valid phone number with country code, like +91 98765 43210.';
  }
  return errors;
}
