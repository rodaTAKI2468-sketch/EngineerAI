# EngineerAI Technologies website

The public-facing website for EngineerAI Technologies (Pty) Ltd. Built with Next.js 15 and React 19.

## Run locally

Requirements: Node.js 20.9 or later.

```bash
cd web
npm install
npm run dev
```

Open http://localhost:3000.

## Current website scope

- Corporate company introduction and positioning.
- Engineering platform and capability overview.
- Dedicated student and business landing pages.
- Shared account portal with separate student and business dashboard previews.
- Indicative South African student pricing.
- Current Streamlit engineering prototype link.
- Responsive layouts and search metadata.

## Not live yet

This website is currently an informational preview. It does not yet provide:
- Secure customer registration or login (portal pages are previews only).
- Student verification.
- Database-backed accounts or saved projects.
- Paystack checkout, recurring billing or payment verification.
- Subscription entitlements or business team administration.
- Production engineering API integration.
- A live contact form or published company contact address.

Do not collect payments or promise paid access until those services have been implemented, tested and secured.

The existing Streamlit engineering prototype remains separate and unchanged.

## Student and business portal routes

- `/student/` — student overview and current prototype link.
- `/business/` — business overview.
- `/account/` — shared account portal and workspace selection.
- `/dashboard/student/` — student dashboard preview.
- `/dashboard/business/` — business dashboard preview.

These pages currently provide navigation and previews only. Dashboard previews are public and are not access-controlled. Connect a secure authentication provider and database before accepting credentials, saving user data, verifying students, or exposing private business information.


## Deploy on Cloudflare Pages (free static hosting)

The website uses Next.js static export (`output: "export"`) and writes the deployable site to `web/out/`.

1. Push or merge the website branch into the GitHub repository's `main` branch.
2. In the Cloudflare dashboard, open **Workers & Pages** and choose **Create application → Pages → Connect to Git**.
3. Select the `rodaTAKI2468-sketch/EngineerAI` repository.
4. Set the production branch to `main`.
5. Set the root directory to `web`.
6. Set the build command to `npm run build`.
7. Set the build output directory to `out`.
8. Deploy. Cloudflare will provide a `*.pages.dev` address.

No API keys or payment credentials are needed for this static informational website. Do not add payment secrets until the authenticated payment backend is implemented.
