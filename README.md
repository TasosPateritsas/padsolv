# PADsolv

Single-page landing site for **PADsolv**, a 3-person tech agency in Athens, Greece.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- IBM Plex Sans / IBM Plex Mono

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Language (EN / EL)

The site is bilingual. English is the default and stays unprefixed. Greek lives under `/el`.

- English: `/`, `/services`, `/contact`
- Greek: `/el`, `/el/services`, `/el/contact`

The `[EN | EL]` toggle opens the same page in the other language. Old `?lang=el` links redirect to the matching `/el` URL. The brand name **PADsolv** never translates.

## Build

```bash
npm run build
npm start
```

## Sections

- Hero
- Services (What we build)
- Work / portfolio
- Team
- Contact

## Contact form email

The contact form and the launch list email the team from the server (`src/lib/mail.ts`), with the visitor's address as Reply-To. If nothing is configured, the forms show an error instead of pretending to send.

Mail goes out through [Resend](https://resend.com). The `padsolv.com` domain is verified there (region eu-west-1), the sender is `forms@padsolv.com`, and the notification goes to `info@padsolv.com`, which Cloudflare Email Routing forwards to all three of us.

- `RESEND_API_KEY` (secret, required): a Resend API key. Locally, put it in `.dev.vars`.
- `MAIL_TO` (plain variable, optional): comma-separated recipients that replace `info@padsolv.com`.

Variables live in the Cloudflare dashboard (Workers & Pages, padsolv, Settings, Variables and Secrets), or in `.dev.vars` locally. Add `RESEND_API_KEY` with type **Secret**: a plain variable added in the dashboard is deleted by the next `wrangler deploy`, a secret is kept. A change needs a new deploy.

## Deploy

The site runs as the Cloudflare Worker `padsolv` and is served at padsolv.com. Workers Builds deploys it on every push to `main`.

Use these commands in Workers Builds for `padsolv`.

- Build command `npx opennextjs-cloudflare build`
- Deploy command `npx opennextjs-cloudflare deploy`

After the Cloudflare build command finishes, run `npx opennextjs-cloudflare preview` to test the Worker locally.
