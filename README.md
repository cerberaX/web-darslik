# Web yo'li

Web texnologiyalarini endi o'rganayotganlar uchun dependencylarsiz, bitta sahifali interaktiv o'zbek (lotin) darslik. Unda browser, URL/DNS, HTTP/HTTPS, frontend/backend, serverlar, PHP/database, API, tokenlar va xavfsiz ishlash tushunchalari sodda metaforalar orqali tushuntiriladi.

## GitHub Pages

Saytni GitHub Pages orqali yoqish uchun:

1. GitHub'da repositoryning **Settings** > **Pages** bo'limini oching.
2. **Build and deployment** ostida **Deploy from a branch** variantini tanlang.
3. Branch sifatida **main**, papka sifatida **/(root)** ni belgilang va **Save** tugmasini bosing.

Sayt manzili: <https://cerberaX.github.io/web-darslik/>

## OWASP Top 10 (2021) darsligi

[`owasp/`](owasp/) — OWASP Top 10 bo'yicha o'zbek lotin tilidagi ko'p sahifali, interaktiv va himoyaga yo'naltirilgan darslik. Har bir bobda sodda ta'rif, hayotiy metafora, alomatlar, xavfsiz arxitektura, himoya tamoyillari va brauzerda ishlaydigan mini test bor.

Materialda ekspluatatsiya, payload yoki zarar yetkazishga yo'naltiruvchi ko'rsatmalar berilmaydi. GitHub Pages GitHub Actions orqali deploy qilinishi uchun **Settings → Pages → Build and deployment → Source: GitHub Actions** tanlanadi.

## Detection Awareness — Blue Team darsligi

[`detection-awareness/`](detection-awareness/) — Evasion & Detection Awareness mavzusini faqat himoyaviy, nazariy va Blue Team yo'nalishida tushuntiradigan o'zbek lotin tilidagi ko'p sahifali interaktiv darslik. U antivirus/endpoint himoyasi, EDR/XDR/IDR, telemetry, log manbalari, SIEM, signal-to-noise, alert triage va incident response tushunchalarini sodda metaforalar hamda mini testlar bilan yoritadi.

Materialda evasion yoki bypass usullari, detectiondan qochish, stealth/OPSEC yo'riqnomalari, buyruqlar, payloadlar, exploitlar va hujum usullari yo'q. Amaliy resurslar faqat ruxsatli, defensive beginner lablar hamda rasmiy treninglarga havola qiladi.

GitHub Pages uchun repository **Settings → Pages → Build and deployment → Source: GitHub Actions** holatida bo'lishi kerak. Action bajarilgach darslik manzili: <https://cerberaX.github.io/web-darslik/detection-awareness/>

## Mahalliy ko'rish

`index.html` yoki `detection-awareness/index.html` faylini brauzerda oching. Hech qanday o'rnatish yoki dependency kerak emas.

---

## CERBERA application

Production website and administration console for `cerbera.uz`. The application is built with Next.js, TypeScript, PostgreSQL, and a server-validated JSON management console.

## Architecture

- **Public site:** responsive server-rendered pages in Uzbek, Russian, and English; the canonical public URL is controlled by `NEXT_PUBLIC_SITE_URL`.
- **Content:** local source translations cover public editorial pages. Published services, articles, portfolio items, and download assets are read from PostgreSQL so approved console updates are reflected on the public site.
- **Administration:** `/admin` uses an opaque, hashed, 8-hour session with a 30-minute idle timeout, strict same-site cookie policy, double-submit CSRF token, role authorization, persistent lockout after failed logins, and audit logging.
- **Sensitive intake:** contact and appointment payloads are validated, rate-limited, and encrypted with AES-256-GCM before storage.
- **Database:** `migrations/001_initial.sql` creates all tables and seeds the public content and download catalog. The bootstrap owner is created separately from environment variables.

## Local setup

1. Copy `.env.example` to `.env` and set a PostgreSQL `DATABASE_URL`, the HTTPS public URL, `DATA_ENCRYPTION_KEY`, `ADMIN_EMAIL`, and a unique `ADMIN_PASSWORD` with at least 16 characters. Keep `DATABASE_SSL_MODE=require` for external PostgreSQL.
2. Install Node.js 20.11 or newer and dependencies: `npm install`.
3. Apply the schema and seed public content: `npm run db:migrate`.
4. Create the first owner only once: `npm run db:seed-admin`.
5. Start development: `npm run dev`.

Run `npm run typecheck`, `npm test`, and `npm run build` before deployment.

## Docker and ISPmanager deployment

1. Create `.env` from `.env.example`; also set `POSTGRES_PASSWORD` for `docker-compose.yml`.
2. Use a long, unique database password and generate the encryption key with `openssl rand -base64 32`.
3. Run `docker compose up --build -d`. The `migrate` job completes before the web container starts.
4. Run the one-time owner bootstrap from the built source image: `docker compose run --rm migrate npm run db:seed-admin`.
5. In ISPmanager, proxy the HTTPS `cerbera.uz` virtual host to `127.0.0.1:3000`; enable the host certificate and preserve `X-Forwarded-For`.

Do not expose PostgreSQL publicly. Back up the PostgreSQL volume and protect the encryption key separately; without the same key, encrypted contact records cannot be decrypted. Rotate it only through a planned re-encryption process.

## Security notes

The application uses parameterized database queries, strict schemas, immutable resource allowlists, CSRF/origin checks, safe React output encoding, restricted download paths, CSP, HSTS, clickjacking protection, permissions policy, login throttling, account lockout, hashed session tokens, audit records, and `/.well-known/security.txt`. Report suspected vulnerabilities through the Responsible Disclosure page or `security@cerbera.uz`; do not send credentials or exploit payloads.
