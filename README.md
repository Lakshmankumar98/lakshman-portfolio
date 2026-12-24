# Lakshman Kumar Kolukulapalli: Portfolio

A premium, animated single-page portfolio for a **Data Engineer**,
built with **React** (Create React App). Violet-indigo-cyan data-viz theme, dark/light mode,
scroll animations, cursor spotlight, typewriter role, big scale-metric stats, self-hosted
fonts/icons, SEO structured data, and security hardening (CSP, anti-clickjacking).

---

## 🚀 Run locally

Requires **Node.js 18+**.

```bash
npm install      # install dependencies
npm start        # dev server at http://localhost:3000
npm test         # run tests
npm run build    # production build in /build
```

---

## 📤 Push to GitHub, then publish to GitHub Pages

### Step 1: Create a GitHub repo
Create an empty repo on GitHub, e.g. **`lakshman-portfolio`** (or any name). Don't add a README/license from GitHub: keep it empty.

### Step 2: Push this code
From inside the unzipped `lakshman-portfolio` folder:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git push -u origin main
```
Replace `<USERNAME>` and `<REPO>` with the real values.

### Step 3: Deploy to GitHub Pages
This project uses relative paths (`"homepage": "./"`), so it works on **any** repo name automatically.

```bash
npm run deploy
```
This builds the site and pushes the `/build` output to a **`gh-pages`** branch. Wait for `Published`.

### Step 4: Turn on Pages
In the GitHub repo: **Settings → Pages → Build and deployment → Source: `gh-pages` branch, `/ (root)` → Save.**

The site goes live at:
**`https://<USERNAME>.github.io/<REPO>`**
(First deploy takes 1–3 minutes.)

> **User site option:** if the repo is named exactly `<USERNAME>.github.io`, the site is served at the root domain `https://<USERNAME>.github.io` instead.

### Optional: custom domain
Add a file `public/CNAME` containing just the domain (e.g. `lakshmankumar.com`), redeploy, and set the domain in Settings → Pages. Then change `"homepage"` in `package.json` to the full `https://` URL and update the absolute URLs in `public/index.html`.

---

## ✏️ What to customize

All content lives in **`src/App.js`** near the top (plain JS arrays):

| Constant | Controls |
|----------|----------|
| `ROLES` | Rotating typewriter titles |
| `STATS` | Animated headline metrics |
| `TECH` | Marquee icons |
| `SKILLS` | Expertise category cards |
| `EXPERIENCE` | Career timeline |
| `PROJECTS` | Platform-module cards |
| `EDUCATION` / `CERTIFICATIONS` / `TRAINING` | Background section |
| `CONTACTS` | Email, phone, LinkedIn, location |

Other files:
- **`public/Lakshman_Kolukulapalli_Resume.pdf`**: downloadable resume (replace with the real/latest PDF)
- **`public/og-image.png`**: social share card (1200×630)
- **`src/App.css`**: theme colors are CSS variables at the very top

> Add a GitHub or demo URL to a project's `code` or `demo` field in `PROJECTS` to show its button.
> The site URL in `public/index.html` (`og:url`, `og:image`) must match where the site is hosted.

---

## 🔒 Security notes
- All fonts and icons are **self-hosted** (no third-party CDN requests).
- Strict **Content-Security-Policy** in `public/index.html`.
- `public/framebuster.js` gives client-side anti-clickjacking (GitHub Pages can't send
  security HTTP headers).

---

Built with React · react-icons · @fontsource.
