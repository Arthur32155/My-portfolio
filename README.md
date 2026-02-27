# Isaac Fenyi Arthur — Portfolio Website
### Xentage360 / Xentech | Web Designer · UI Specialist · Tech Founder

---

## 📁 Project Overview

This is a **fully self-contained, single-page portfolio website** built with pure HTML, CSS, and JavaScript. It requires **no framework, no build tool, no server, and no dependencies** to run. Open one file — it works.

**Tech stack:** HTML5 · CSS3 · Vanilla JavaScript (Canvas API)  
**Design style:** Next-gen cyberpunk / tech UI — animated circuit background, neon glassmorphism, Orbitron + Rajdhani + Share Tech Mono fonts (loaded via Google Fonts CDN)

---

## 📂 Directory Structure

```
isaac-portfolio/
│
├── index.html              ← Main portfolio file (complete, self-contained)
│
├── assets/
│   ├── css/
│   │   └── custom.css      ← Optional: extract styles here for larger projects
│   ├── js/
│   │   └── canvas.js       ← Optional: extract canvas animation here
│   └── images/             ← Add your own photos, logos, project screenshots here
│
├── docs/
│   └── deployment.md       ← Detailed deployment guide (all platforms)
│
├── README.md               ← This file
└── LICENSE.txt             ← Your ownership license
```

> **Note:** All CSS and JavaScript is currently embedded inside `index.html` for maximum portability. The `assets/` folders are provided as placeholders for when you choose to scale the project.

---

## ⚡ Running Locally (Zero Setup)

### Option 1 — Just Open It (Simplest)
```
1. Download the project folder
2. Double-click index.html
3. It opens in your browser — done.
```
> ✅ Works in Chrome, Firefox, Edge, Safari, Brave

### Option 2 — Local Dev Server (Recommended for editing)

If you want live reload while editing, use any of these:

**Using VS Code (easiest):**
```
1. Install VS Code → https://code.visualstudio.com
2. Install the "Live Server" extension (by Ritwick Dey)
3. Open the isaac-portfolio/ folder in VS Code
4. Right-click index.html → "Open with Live Server"
5. Browser opens at http://localhost:5500
```

**Using Python (if installed):**
```bash
cd isaac-portfolio/
python -m http.server 8080
# Open http://localhost:8080 in your browser
```

**Using Node.js (if installed):**
```bash
npm install -g serve
serve isaac-portfolio/
# Open http://localhost:3000
```

---

## 🌐 Deploying Online (Free Options)

### Option A — GitHub Pages (Free, Permanent URL)
```
1. Create a free account at https://github.com
2. Create a new repository named: yourusername.github.io
3. Upload index.html to the repository root
4. Go to Settings → Pages → Source: main branch → root
5. Your site is live at: https://yourusername.github.io
```

### Option B — Netlify (Free, Custom Domain Support)
```
1. Go to https://netlify.com → Sign up free
2. Drag and drop the isaac-portfolio/ folder onto the Netlify dashboard
3. Your site is instantly live at: https://random-name.netlify.app
4. Optional: connect your own domain in Site Settings → Domain Management
```

### Option C — Vercel (Free, Fast CDN)
```
1. Go to https://vercel.com → Sign up free
2. Click "Add New Project" → Import your GitHub repo, OR
3. Use Vercel CLI:
   npm install -g vercel
   cd isaac-portfolio/
   vercel
4. Live at: https://your-project.vercel.app
```

### Option D — Cloudflare Pages (Free, Fastest Global CDN)
```
1. Go to https://pages.cloudflare.com
2. Connect GitHub or upload files directly
3. Deploy — global CDN, free SSL, custom domain
```

### Option E — Traditional Web Hosting (cPanel / Namecheap / Bluehost)
```
1. Purchase hosting + domain (e.g., isaacarthur.com)
2. Log into cPanel → File Manager
3. Navigate to public_html/
4. Upload index.html
5. Your site is live at your domain
```

---

## ✏️ Customization Guide

### Change Your Name / Tagline
Open `index.html` and search (Ctrl+F) for:
- `"ISAAC FENYI ARTHUR"` → replace with updated name/brand
- `"isaacarthur394@gmail.com"` → your email
- `"0537 968 094"` → your phone

### Change Colors (CSS Variables — top of `<style>` block)
```css
:root {
  --cyan: #00f5ff;    /* Primary neon accent */
  --gold: #ffd700;    /* Gold accent */
  --blue: #4d9fff;    /* Blue accent */
  --green: #00ff88;   /* Green accent */
  --purple: #b060ff;  /* Purple accent (trading/mindset sections) */
  --bg: #020810;      /* Background dark */
}
```

### Add a Real Profile Photo
Inside `assets/images/`, add your photo, then in `index.html` add to the hero section:
```html
<img src="assets/images/isaac-photo.jpg" 
     alt="Isaac Arthur" 
     style="width:180px; border-radius:4px; border:1px solid var(--cyan);">
```

### Add Real Project Screenshots
Replace the CSS mockup screens with actual screenshots:
```html
<div class="port-screen">
  <img src="assets/images/project-royalgrill.jpg" 
       alt="Royal Grill Website" 
       style="width:100%; height:100%; object-fit:cover;">
</div>
```

### Add a New Section
Copy any existing `<div class="section">` block and modify the content.

### Make It a WordPress Theme
The HTML structure can be converted to a WordPress theme:
```
/wp-content/themes/isaac-portfolio/
  ├── index.php       ← Copy HTML body content here
  ├── style.css       ← Copy CSS here + add WP theme header comment
  ├── header.php      ← Nav + head section
  ├── footer.php      ← Footer section
  └── functions.php   ← Enqueue Google Fonts
```

---

## 🔤 Fonts Used

All fonts load from Google Fonts CDN (requires internet):

| Font | Use |
|------|-----|
| Orbitron | Headings, section numbers, brand — tech/space feel |
| Share Tech Mono | Data labels, terminal text, system keys |
| Rajdhani | Body text, descriptions — clean and modern |

**For offline use**, download fonts from:
- https://fonts.google.com/specimen/Orbitron
- https://fonts.google.com/specimen/Share+Tech+Mono
- https://fonts.google.com/specimen/Rajdhani

Then replace the Google Fonts `<link>` tag with local `@font-face` declarations.

---

## 🔧 No Dependencies

This project has:
- ❌ No npm / node_modules
- ❌ No React, Vue, or Angular
- ❌ No webpack or build process
- ❌ No backend server required
- ❌ No database
- ✅ 100% pure HTML + CSS + Vanilla JS
- ✅ Single file deployment possible

---

## 📱 Browser Support

| Browser | Support |
|---------|---------|
| Chrome 80+ | ✅ Full |
| Firefox 75+ | ✅ Full |
| Edge 80+ | ✅ Full |
| Safari 13+ | ✅ Full |
| Mobile Chrome | ✅ Full |
| Mobile Safari | ✅ Full |
| IE 11 | ❌ Not supported |

---

## 📄 License & Ownership

See `LICENSE.txt` in this folder for full ownership details.

**Summary:** You own this code 100%. Full commercial rights included.

---

## 🚀 Next Steps Recommended

1. **Add your real photo** to the hero section
2. **Replace mockup projects** with actual screenshots of your work
3. **Add a contact form** using Formspree (free): https://formspree.io
4. **Connect a custom domain** (e.g., `isaacarthur.dev` or `xentage360.com`)
5. **Add Google Analytics** to track visitors
6. **Convert to WordPress** when ready to manage content via CMS

---

*Built with purpose. Accra, Ghana. © 2025 Isaac Fenyi Arthur — Xentage360 / Xentech*
