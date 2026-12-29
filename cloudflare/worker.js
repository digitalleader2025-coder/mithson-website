// Runs the website's form APIs (/api/*) on Cloudflare. Pages and pictures are served straight from dist.
import { createServer } from 'node:http';
import { httpServerHandler } from 'cloudflare:node';
import application from '../api/application.js';
import applicationUpload from '../api/application-upload.js';
import availability from '../api/availability.js';
import book from '../api/book.js';
import brochure from '../api/brochure.js';
import enquiry from '../api/enquiry.js';
import enquiryUpload from '../api/enquiry-upload.js';
import verify from '../api/verify.js';
import { sendJson } from '../api/_lib/http.js';
import { isSupabaseConfigured, touchDatabase } from '../api/_lib/supabase.js';

const ROUTES = new Map(Object.entries({
  '/api/application': application,
  '/api/application-upload': applicationUpload,
  '/api/availability': availability,
  '/api/book': book,
  '/api/brochure': brochure,
  '/api/enquiry': enquiry,
  '/api/enquiry-upload': enquiryUpload,
  '/api/verify': verify,
}));

createServer(async (req, res) => {
  const handler = ROUTES.get(req.url.split('?')[0]);
  if (!handler) return sendJson(res, 404, { error: 'Not found.' });
  try {
    await handler(req, res);
  } catch (err) {
    console.error('[api] failed', err);
    if (!res.headersSent) sendJson(res, 500, { error: 'Something went wrong. Please try again.' });
  }
}).listen(8080);
const api = httpServerHandler({ port: 8080 });

export default {
  fetch(request, env, ctx) {
    // only Cloudflare's own header can be trusted for the visitor's address; the others can be faked
    const headers = new Headers(request.headers);
    headers.set('x-forwarded-for', request.headers.get('cf-connecting-ip') ?? 'local');
    headers.delete('x-forwarded-host');
    return api.fetch(new Request(request, { headers }), env, ctx);
  },
  // twice a week, so a quiet week does not pause free Supabase
  async scheduled() {
    if (isSupabaseConfigured) await touchDatabase();
  },
};
