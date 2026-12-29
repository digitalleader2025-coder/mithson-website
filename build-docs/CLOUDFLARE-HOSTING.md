# Hosting the Mithson website on Cloudflare

> **Replaced on 29-12-2026 by [WEBSITE-SETUP-GUIDE.pdf](WEBSITE-SETUP-GUIDE.pdf).** Use that one. This file is kept only for the old account details.

- Live address: https://mithson.pages.dev
- Cloudflare project name: `mithson` (Workers & Pages), in the company's Cloudflare account
- Type: Cloudflare Pages, direct upload. Nothing is published by itself: a change goes live only when you publish.

## 1. Publish a new version by hand

First build the site. In the project folder run:

```powershell
npm run build
```

This makes a folder called `dist`. Then use either way.

**Way A: drag and drop**

1. Open https://dash.cloudflare.com and sign in.
2. Open **Workers & Pages**, then the project **mithson**.
3. Choose **Create a new deployment**, and pick **Production**.
4. Drag the `dist` folder into the box.
5. Choose **Save and Deploy**.

**Way B: one command** (sign in first with `npx --yes wrangler@4.110.0 login` if it asks)

```powershell
npx --yes wrangler@4.110.0 pages deploy dist --project-name mithson --branch main --commit-dirty=true
```

**Go back to an older version:** project **mithson**, **Deployments**, the three dots beside an older one, **Rollback**.

## 2. Before mithson.com is connected

The contact, careers, brochure and booking forms do not work on Cloudflare yet. Their server part (`/api`) still runs
only on Vercel, and on 2026-12-26 booking and file storage
were failing there too (Upstash and Supabase not answering). Move and test it before connecting mithson.com, or customer enquiries will be lost.

## 3. Connect mithson.com later

Checked 2026-12-26: the domain is registered at GoDaddy, its settings (DNS) are at Wix, and email is Microsoft 365.
The domain can stay in the GoDaddy account. Only its two nameservers change.

1. Cloudflare: **Domains**, **Onboard a domain**, enter `mithson.com`, choose the Free or Pro plan.
2. Cloudflare copies the existing records. Compare them with the list in Wix, one by one. These must be there, set to
   **DNS only**, or company email stops:
   - MX `mithson.com` to `mithson-com.mail.protection.outlook.com` (priority 10)
   - TXT `v=spf1 include:spf.protection.outlook.com -all`
   - TXT `MS=ms94016190` and TXT `D8725604`
   - CNAME `autodiscover`, `lyncdiscover`, `sip`, `enterpriseregistration`
   - anything else shown in Wix (this list came from an outside look-up and may not be complete)
3. GoDaddy: open mithson.com, **Nameservers**, **Change**, and enter the two names Cloudflare gives you.
4. Wait until Cloudflare shows the domain as **Active**.
5. Project **mithson**, **Custom domains**, **Set up a custom domain**: add `mithson.com`, then again for `www.mithson.com`.
   Cloudflare makes the certificate (padlock).
6. Add the new address to the allowed lists of Turnstile and reCAPTCHA.
7. Send and receive a test email, and test every form.

The domain must be added to the same Cloudflare account that holds the project **mithson**.
Until step 3 the old Wix site stays live and nothing changes for visitors.

## 4. Security

**On now** (from `public/_headers`, sent with every page):

- HTTPS only, with a free certificate and Cloudflare's attack (DDoS) protection
- Only approved sources may run scripts on the site (Content-Security-Policy)
- Other websites cannot show our site inside theirs
- Camera, microphone, location, payment and USB access are off
- The pages.dev address is hidden from search engines, so it will not compete with mithson.com

**Switch on when mithson.com is connected** (Cloudflare offers these only for your own domain):

| Setting | Where | Plan |
|---|---|---|
| Always Use HTTPS | SSL/TLS, Edge Certificates | Free |
| Minimum TLS Version 1.2 | SSL/TLS, Edge Certificates | Free |
| Bot Fight Mode | Security, Settings | Free |
| Basic firewall rules | On by itself | Free |
| Rate limit on `/api/*` | Security rules | Free (limited) |
| DNSSEC | DNS, Settings, then add the DS record at GoDaddy | Free |
| Full managed firewall rules | Security, Settings | Pro |

**Your account:** turn on two-step sign-in for Cloudflare (**My Profile**, **Authentication**) and for GoDaddy.

If a new outside service is added to the site (a map, a chat, a video), add its address to `public/_headers`, or the
browser will block it.
