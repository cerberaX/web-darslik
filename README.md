# CerberaX Security Portfolio

A dependency-free, responsive cybersecurity portfolio built for GitHub Pages. It presents a professional, redacted case study and links to the repository's defensive learning resources.

## Portfolio content

The root site includes:

- A professional overview, capabilities, and security working method.
- A redacted July 2026 authorized white-box assessment case study for an accounting firm.
- A responsible summary of authorization, high-level findings, risk impact, remediation direction, reporting, and ethics.
- Links to the existing [OWASP Top 10 guide](owasp/) and [Detection Awareness course](detection-awareness/).

The case study deliberately does not publish client-identifying details, technical evidence, targets, credentials, endpoints, exploitation instructions, or exact counts.

## Local development

No package installation or build step is required. From the repository root, serve the files with any static web server, for example:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The root portfolio is at `/`; the supporting learning resources are at `/owasp/` and `/detection-awareness/`.

## GitHub Pages deployment

This repository includes [`.github/workflows/pages.yml`](.github/workflows/pages.yml), which deploys the static site from the repository root whenever changes are pushed to `main`.

1. Push the desired changes to the `main` branch.
2. In GitHub, open **Settings** > **Pages**.
3. Set **Build and deployment** > **Source** to **GitHub Actions**.
4. Wait for the **Deploy static site to Pages** workflow to complete.

For this repository, the expected site address is <https://cerberaX.github.io/web-darslik/>. No credentials or publishing action are required from local development.
