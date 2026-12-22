# Toufique Zaman Topu — 3D Dossier

An interactive 3D portfolio built as an **investigation graph**. Every section is a node in a
connected world. Scroll moves the camera along the same chain. Hover a node to see its section,
click to travel there.

> Research sources and checked facts: [`../research.md`](../research.md)

---

## Why this concept

Three ideas were considered:

1. **The Dossier Graph** (chosen) — a chain of evidence nodes linked by data pulses, like the
   relationship graph inside NexusOSINT and the case work of Bug Mohol's investigation wing.
2. **Packet Dive** — camera falling through network layers (L7 → L1). Memorable, but hard to map
   to personal sections.
3. **Bug Mohol neighbourhood** — a literal 3D "mohol" (neighbourhood). Too literal and slow to read.

**The Dossier Graph wins** because it comes from Toufique's real work (OSINT dossiers, case files,
Bug Mohol Investigation Bureau), it explains the page as you scroll, and every node is a real link
to real content. No floating cubes, no particle globes.

## Stack

- React 18 + TypeScript + Vite 5
- three.js + @react-three/fiber + @react-three/drei
- GSAP + ScrollTrigger (reveals, skipped with reduced motion)
- Custom GLSL radar floor, additive lines, moving data pulses
- Fonts: Space Grotesk, Inter, JetBrains Mono

## Run it

```bash
cd portfolio-3d
npm install
npm run dev       # http://localhost:5173
npm run build     # typecheck + production build in dist/
npm run preview   # serve dist/ locally
```

## Edit content

All visitor-facing content lives in **one file**:

```
src/data/portfolio.ts
```

Change profile text, projects (problem / what I did / result), skills, journey, contact channels
and footer links there. No component edits are needed.

- Section list and 3D node names: `sections` in the same file.
- Photo: `public/photo.jpg`
- Social preview image: `public/og.png` (1200×630)
- Colors, spacing, typography: `src/styles.css` (tokens at the top)

## Performance, fallback, accessibility

- 3D is lazy-loaded (`React.lazy`) — the first paint is HTML/CSS only.
- DPR is capped at 1.6. Low-poly geometry, additive lines instead of post-processing bloom.
- **2D fallback** is used automatically when any of these is true:
  `prefers-reduced-motion`, no WebGL, `Save-Data`, ≤ 2 CPU cores, or ≤ 2 GB device memory.
  Content is identical; the CSS grid background replaces the canvas.
- Real HTML text: `index.html` contains a full static version for crawlers and no-JS visitors.
- Semantic sections, skip link, visible focus rings, keyboard-usable nav and links.
- The canvas and hover labels are `aria-hidden`; all content is also plain HTML.
- Touch devices do not capture canvas pointers, so page scroll is never blocked.

Tested at desktop (1280×800, 1024×693) and mobile (390×844). Screenshots are in `screenshots/`.

## Deploy

### Option A — Vercel (fastest)

1. In Vercel, **Add New → Project** and import `Zaman-Topu/Zaman-Topu.github.io`.
2. Set **Root Directory** to `portfolio-3d`.
3. Framework preset: **Vite**. Build command `npm run build`. Output `dist`.
4. Deploy. Vercel gives you a URL such as `https://zaman-topu.github.io-project.vercel.app`.
5. In `portfolio-3d/index.html`, update `canonical`, `og:url`, `og:image`, `twitter:image` to the
   new domain (and the path of `og.png`). Then set a custom domain in Vercel if wanted.

`vite.config.ts` uses `base: './'`, so it works at any path.

### Option B — GitHub Pages (replace the current static site)

The current live portfolio is served from the repo root. The new app builds to `portfolio-3d/dist`.

1. A ready workflow is at `.github/workflows/deploy-portfolio-3d.yml`.
2. Push the repo to GitHub, then open **Settings → Pages** and set **Source** to
   **GitHub Actions**.
3. Run the workflow (it also runs on every push that changes `portfolio-3d/`).
4. The site is published at `https://zaman-topu.github.io/`.

**Important:** this replaces the current `index.html` site at the root. The old files stay in the
repo, so you can switch back. The blog (`blog.html`, `blog/`) stays at its URLs only if you keep the
old files in the published artifact — if you want to keep the blog, publish both or move the blog
under `/blog` later. Confirm this before the first deploy.

Also update the URLs in `index.html` as described in Option A.

### Option C — keep both sites

Publish the build into a subfolder (for example `portfolio-3d/` on Pages) by setting
`base: '/portfolio-3d/'` in `vite.config.ts`, then copying `dist/` into the repo root as
`portfolio-3d/`. The old site stays live at `/`.

---

## Facts I was not sure about (left out or marked)

1. **Attachments not received** — the LinkedIn PDF, CV, photo and logo were listed in the brief
   but not attached. I used `assets/image/about-img.png` from the repo (compressed to
   `public/photo.jpg`). No Bug Mohol logo was invented; the site uses a text monogram.
2. **"2+ Years Experience", "10+ CTFs", "50+ Bugs Found", "Hall of Fame"** — on the old site only.
   Not verified anywhere public, so not shown.
3. **Hour of Code certificates** (Dance Party 2024, Frozen) — images exist in the repo, but they
   are beginner coding certificates, not security credentials. Left out.
4. **"High School Student" / older role claims** — the old site says "High School Student". A
   LinkedIn post says "SSC 2027 candidate", so the site uses that.
5. **TryHackMe** — the profile URL loads only a client shell; rank, badges and rooms could not be
   read. No CTF numbers are shown.
6. **Bug Mohol details** — "founded August 21, 2024" comes from the old `index.html`. The live
   site and LinkedIn confirm August 2024 only. The "BIB" research wing comes from the old site and
   a LinkedIn post, not from the live site.
7. **Project metrics** — stars/forks (33/6 for BUG TV, 2 for NexusOSINT) were read from the GitHub
   API on 2026-12-21 and will change over time. "Every 48 hours" and "25+ repos" come from the
   BUG TV README. "~20 modules" is a count of the command table in the NexusOSINT README.
8. **Services list** — the old site lists services such as zero-day analysis and exploit
   development. Those are not proven results, so the new site shows focus areas instead.
9. **"Arch Linux daily driver" / full-stack background** — from a LinkedIn post.
10. **LinkedIn return code** — LinkedIn blocks automated checks (HTTP 999). The link works in a
    normal browser. TryHackMe returned 429 during the link check (rate limit).

## File map

```
portfolio-3d/
├─ index.html            HTML shell, SEO/social meta, static fallback content
├─ src/
│  ├─ data/portfolio.ts  ← ALL CONTENT
│  ├─ App.tsx            sections, nav, GSAP reveals, fallback switch
│  ├─ scene/Scene.tsx    the 3D Dossier Graph
│  ├─ styles.css         design tokens + layout + responsive + reduced motion
│  └─ main.tsx
├─ public/               photo.jpg, og.png, favicon.svg
├─ screenshots/          desktop + mobile checks
└─ vite.config.ts
```
