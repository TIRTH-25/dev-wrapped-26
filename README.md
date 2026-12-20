<p align="center">
  <img src="./public/og-image.png" alt="DevWrapped.26 — Your 2026 Year in Code" width="100%" />
</p>

<h1 align="center">DevWrapped.26</h1>

<p align="center">
  <strong>Your 2026 Year in Code, wrapped in seconds.</strong><br />
  Auto-sync your 2026 stats from GitHub or customize manually—no login, zero watermarks.
</p>

<p align="center">
  <a href="https://dev-wrapped-26.vercel.app/"><strong>Live Demo</strong></a> •
  <a href="https://dev-wrapped-26.vercel.app/wrap"><strong>Create Your Wrap</strong></a> •
  <a href="https://github.com/TIRTH-25/dev-wrapped-26"><strong>GitHub</strong></a>
</p>

---

A customizable **Year in Code** card generator for developers, students, and open-source contributors. Auto-fill your 2026 stats from GitHub or enter them manually, customize your theme and tech stack, and export crisp, ready-to-share PNGs for Stories, Instagram, X, or LinkedIn.

## Story Preview

<p align="center">
  <img src="./public/TIRTH-25-wrapped-2026-story.png" alt="DevWrapped.26 Story Export" width="300" />
</p>

## Features

- **3 Persona Modes** — Switch between **Developer**, **Student**, and **Open Source** cards with tailored taglines, stat fields, and dynamic footer icons (`Briefcase`, `GraduationCap`, `Globe`).
- **GitHub Auto-Fill** — Fetch live profile stats via the built-in `/api/github` route with optional `GITHUB_TOKEN` support to avoid API rate limits.
- **Dynamic Theming** — Switch between **Obsidian**, **Midnight**, **Emerald**, and **Sunset** themes with real-time synced accent colors across the card, editor, and export modal.
- **Full Profile Customization** — Customize your handle, role, company/college, personality badge (defaults to *Sharma Ji Ka Dev*), custom avatar, background image with opacity slider, and a pinned **2026 Remark** sticky note.
- **Avatar Cropping & Resizing** — Drag, zoom, and crop uploaded avatars into a crisp circular frame before applying them to your card.
- **Tech Stack Picker** — Search and select up to **8 Most Used Apps** and **8 Most Used Languages** with branded icon tiles.
- **Multi-Ratio PNG Export** — Powered by `html-to-image` with a live framed preview modal supporting:
  - **Story (9:16)** — `1080×1920` (Instagram & TikTok Stories)
  - **Square (1:1)** — `1080×1080` (Instagram & X feeds)
  - **Wide (4:3)** — `1440×1080` (LinkedIn, slides & desktop)
- **One-Click Share & Copy** — Uses the native Web Share API on supported devices with automatic clipboard image copy and download fallbacks.
- **Zero Friction** — No login required, no OAuth permissions, and zero watermarks on exports.

## Themes

| Theme | Background | Accent |
| :--- | :--- | :--- |
| **Obsidian** | `#050507` | Acid Lime |
| **Midnight** | `#070B19` | Cool Blue |
| **Emerald** | `#05110E` | Emerald Green |
| **Sunset** | `#160A14` | Warm Sunset |

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Image Export:** [html-to-image](https://github.com/bubkoo/html-to-image)
- **Avatar Cropping:** [react-easy-crop](https://github.com/ValentinH/react-easy-crop)
- **State Management:** Custom global store (`useWrapStore`)

## Project Structure

```text
dev-wrapped-26/
├── public/
│   ├── og-image.png
│   └── TIRTH-25-wrapped-2026-story.png
├── src/
│   ├── app/
│   │   ├── api/github/route.ts    # GitHub stats fetcher API route
│   │   ├── wrap/page.tsx          # Main card builder & live preview page
│   │   ├── globals.css
│   │   ├── icon.svg               # App favicon
│   │   ├── layout.tsx             # Root layout & SEO metadata
│   │   ├── page.tsx               # Landing page
│   │   ├── robots.ts              # Search engine crawl rules
│   │   └── sitemap.ts             # Dynamic XML sitemap
│   ├── components/
│   │   ├── AvatarCropModal.tsx    # Drag & zoom avatar cropper
│   │   ├── EditorPanel.tsx        # Stats, profile, stack & theme controls
│   │   ├── ExportModal.tsx        # Multi-ratio preview, download & share
│   │   ├── StackPicker.tsx        # Searchable apps & languages picker
│   │   ├── ThemePicker.tsx        # Theme swatches & config
│   │   └── WrapCard.tsx           # Shareable 2026 card component
│   ├── data/
│   │   └── stackOptions.ts        # Language & tool icon definitions
│   ├── store/
│   │   └── useWrapStore.ts        # Global state & default values
│   ├── types/
│   │   └── wrap.ts                # TypeScript interfaces
│   └── utils/
│       └── cropImage.ts           # Canvas crop helper
├── .env.local                     # Optional GITHUB_TOKEN (gitignored)
└── package.json
```

## Getting Started

1. **Clone the repository**
   ```bash
   git clone [https://github.com/TIRTH-25/dev-wrapped-26.git](https://github.com/TIRTH-25/dev-wrapped-26.git)
   cd dev-wrapped-26
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **(Optional) Configure a GitHub token**  
   Create a `.env.local` file in the root directory to avoid GitHub API rate limits:
   ```env
   GITHUB_TOKEN=your_github_personal_access_token
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

Deploy directly on **[Vercel](https://vercel.com/new)**:

1. Sign in with GitHub and import **`dev-wrapped-26`**.
2. If you use a GitHub token locally, expand **Environment Variables** and add `GITHUB_TOKEN`.
3. Click **Deploy**.

## Roadmap

- [ ] Custom developer signature watermark (`Fingerprint` + `devwrap.2026`) on exports
- [ ] Additional card themes & font styles
- [ ] Shareable URL links with encoded stats

## Author

**Tirth Patel** ([@TIRTH-25](https://github.com/TIRTH-25))

---

*2026 plot twist: it worked on my machine. Nobody asked why.*
