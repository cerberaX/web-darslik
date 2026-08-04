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
