# Mazaya Home Spa

Official editorial-style web application for **Mazaya Home Spa** — a 24-hour on-call (outcall) private spa and massage concierge serving local residents, expatriates, and international hotel guests in Jakarta.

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
- **Auto Day / Night Mode (`Siang` / `Malam`)**: Automatically adapts to Jakarta `GMT+7` daytime or nighttime and lets visitors switch manually at any time.
- **Live GMT+7 Jakarta Clock**: Real-time `WIB (GMT+7)` clock displayed in the edition utility bar.
- **Logo & Privacy Splash Screen**: Displays the custom Mazaya Home Spa emblem along with a customer privacy & confidentiality guarantee before entering the front page (`?autostart=1` skips the splash for direct links).
- **Auto-Advancing Top Massage Gallery**: Android-style horizontal swipeable gallery at the top that automatically advances every 2 seconds and opens each treatment's full dispatch on tap.
- **Android-Style Mobile Bottom Navigation & Back-to-Top Cursor**: Thumb-friendly 4-tab fixed bottom navigation bar for smartphones (`< 768px`) and smooth scroll-to-top button.
- **Official WhatsApp Direct Dispatch (`081401610376`)**: Fixed bottom-right official WhatsApp floating action button and treatment-specific booking links (`https://wa.me/6281401610376`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification & Production Build

```bash
# Run unit tests
./node_modules/.bin/tsx --test src/utils/jakartaTime.test.ts src/utils/galleryScroll.test.ts

# TypeScript check & production build
npm run lint
npm run build
```

The production static bundle is generated in `dist/` with relative asset paths (`base: './'`) so it renders cleanly at custom domains (`CNAME`) and GitHub Pages subpaths.

## GitHub Pages Deployment Setup

This repository includes `.github/workflows/deploy.yml`, which automatically installs dependencies (`npm install`), runs unit tests, runs TypeScript verification, builds `dist/` (preserving `CNAME` if present), and deploys to GitHub Pages.

1. Push all files (including `.github/workflows/deploy.yml`) to the `main` branch.
2. In your GitHub repository **Settings -> General**, ensure visibility is **Public** (GitHub Free accounts only allow GitHub Pages on public repositories).
3. Open **Settings -> Pages -> Build and deployment** and set **Source** to **GitHub Actions** (do *not* leave it on "Deploy from a branch").
4. If using a custom domain, keep your `CNAME` file in the repository root — the workflow automatically copies it into `dist/CNAME`.
5. Re-run or push to `main` to publish live.
