# Mazaya Home Spa

Official editorial-style web application for **Mazaya Home Spa** — a 24-hour on-call (outcall) private spa and massage concierge serving local residents, expatriates, and international hotel guests in Jakarta (`GMT+7`).

## Features

- **Editorial Broadsheet Design**: News-journal layout tailored for effortless long-form reading across desktop and mobile viewports.
- **Six Signature Treatments (Long-Form Descriptions, Zero Public Rate Cards)**:
  - **Body Massage**
  - **Massage Lulur**
  - **Massage Totok Wajah**
  - **Deep Tissue Massage**
  - **Swedish Massage** *(with professional therapists for men and women available 24 hours)*
  - **Love Massage (Body to Body)**
- **Bilingual Language Switcher (`ID` / `EN`)**: Complete Indonesian and English editorial editions, including pre-filled contextual WhatsApp booking messages.
- **Day / Night Mode (`Siang` / `Malam`)**: Automatically initializes to Jakarta `GMT+7` daytime or nighttime and lets visitors switch manually at any time.
- **Live GMT+7 Jakarta Clock**: Real-time `WIB (GMT+7)` clock displayed in the edition utility bar.
- **Logo Splash Screen**: Displays the custom Mazaya Home Spa emblem before entering the front page (`?autostart=1` skips the splash for direct links).
- **Android-Style Mobile Bottom Navigation**: Thumb-friendly 4-tab fixed bottom navigation bar for smartphones (`< 768px`).
- **Official WhatsApp Direct Dispatch (`081401610376`)**: Fixed bottom-right official WhatsApp floating action button and treatment-specific booking links (`https://wa.me/6281401610376`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification & Production Build

```bash
# Run unit tests (GMT+7 time logic, WhatsApp URL normalization, bilingual data checks)
npx --yes tsx --test src/utils/jakartaTime.test.ts

# TypeScript check & production build
npm run lint
npm run build
```

The production static bundle is generated in `dist/` with relative asset paths (`base: './'`) so it renders cleanly at both root domains and GitHub Pages subpaths.

## GitHub Pages Deployment

This repository includes `.github/workflows/deploy.yml`, which automatically runs unit tests, TypeScript checks, Vite production build, and deploys `dist/` to GitHub Pages whenever changes are pushed to `main` (or triggered manually via `workflow_dispatch`).

To enable deployment on GitHub:
1. Push this repository to GitHub.
2. Open **Settings -> Pages -> Build and deployment** and set **Source** to **GitHub Actions**.
3. Push to `main` or run the **Deploy Mazaya Home Spa to GitHub Pages** workflow.
