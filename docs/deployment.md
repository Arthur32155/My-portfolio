# Deployment Guide — Isaac Arthur Portfolio
### All platforms, step by step

---

## 🌐 OPTION 1: GitHub Pages (Recommended — Free Forever)

### Step 1: Create GitHub Account
- Go to https://github.com/signup
- Create a free account

### Step 2: Create Repository
- Click the "+" icon → "New repository"
- Name it exactly: `yourusername.github.io` (replace with your GitHub username)
- Set to Public
- Click "Create repository"

### Step 3: Upload Files
```bash
# If using Git CLI:
git init
git add .
git commit -m "Initial portfolio deploy"
git branch -M main
git remote add origin https://github.com/yourusername/yourusername.github.io.git
git push -u origin main
```
Or use GitHub's web interface: Click "uploading an existing file" and drag your files.

### Step 4: Enable GitHub Pages
- Go to your repository → Settings → Pages
- Source: Deploy from branch → main → / (root)
- Click Save

### Result
Your portfolio is live at: **https://yourusername.github.io**
(Takes 2-5 minutes to activate)

---

## ⚡ OPTION 2: Netlify (Easiest — Drag & Drop)

1. Go to https://app.netlify.com/signup — sign up free
2. From the dashboard, drag your entire `isaac-portfolio/` folder into the browser
3. Wait 30 seconds
4. Your site is live at a random URL like `https://amazing-turing-12345.netlify.app`

### Add Custom Domain on Netlify
1. Site Settings → Domain Management → Add custom domain
2. Type your domain (e.g., `isaacarthur.dev`)
3. Follow DNS instructions from your domain registrar
4. Netlify provides free SSL automatically

---

## 🔥 OPTION 3: Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to project
cd isaac-portfolio/

# Deploy
vercel

# Follow prompts — done in under 60 seconds
```
Live at: `https://isaac-portfolio.vercel.app`

---

## 🌍 OPTION 4: Traditional cPanel Hosting

If you have a domain + hosting (Namecheap, Bluehost, SiteGround, etc.):

1. Log into your cPanel at `yourdomain.com/cpanel`
2. Open **File Manager**
3. Navigate to `public_html/`
4. Click **Upload** → upload `index.html`
5. Visit your domain — site is live

### For subdomain (e.g., portfolio.yourdomain.com):
1. cPanel → Subdomains → Create subdomain: `portfolio`
2. Upload `index.html` to the subdomain's directory

---

## 🇬🇭 OPTION 5: Ghanaian Domain (.com.gh) + Hosting

Recommended local providers:
- **Web4Africa** — https://web4africa.com.gh
- **Ghana Domains** — https://ghanadomains.com
- **HostGhana** — https://hostghana.com

Steps:
1. Register `xentage360.com` or `isaacarthur.dev` (try Namecheap for .dev/.com)
2. Purchase basic shared hosting (~$3-5/month)
3. Upload index.html via File Manager or FTP
4. Point domain to hosting nameservers

---

## 📊 Adding Google Analytics (Track Visitors)

1. Go to https://analytics.google.com
2. Create a property for your site
3. Get your Measurement ID (looks like: G-XXXXXXXXXX)
4. Add this code just before `</head>` in index.html:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 📬 Adding a Contact Form (Free — No Backend Needed)

Use **Formspree** (free tier: 50 submissions/month):

1. Go to https://formspree.io → Sign up
2. Create a new form → get your form endpoint
3. Add this HTML to the contact section in index.html:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" style="display:flex;flex-direction:column;gap:12px;max-width:500px;margin:20px auto;">
  <input type="text" name="name" placeholder="Your Name" required
    style="background:rgba(0,245,255,0.05);border:1px solid rgba(0,245,255,0.25);
    color:#e8f4ff;padding:12px 16px;font-family:'Rajdhani',sans-serif;font-size:1rem;">
  <input type="email" name="email" placeholder="Your Email" required
    style="background:rgba(0,245,255,0.05);border:1px solid rgba(0,245,255,0.25);
    color:#e8f4ff;padding:12px 16px;font-family:'Rajdhani',sans-serif;font-size:1rem;">
  <textarea name="message" placeholder="Your Message" rows="5" required
    style="background:rgba(0,245,255,0.05);border:1px solid rgba(0,245,255,0.25);
    color:#e8f4ff;padding:12px 16px;font-family:'Rajdhani',sans-serif;font-size:1rem;resize:vertical;"></textarea>
  <button type="submit" class="btn-p" style="cursor:pointer;border:none;">SEND MESSAGE</button>
</form>
```

---

## 🔒 SSL / HTTPS

All recommended platforms above (GitHub Pages, Netlify, Vercel, Cloudflare) provide **free SSL certificates automatically**. Your site will be served over `https://` with no extra steps.

For traditional cPanel hosting, enable **Let's Encrypt** in cPanel → SSL/TLS → Let's Encrypt.

---

## ⚡ Performance Tips

1. **Compress images** before uploading: use https://squoosh.app
2. **Test speed**: https://pagespeed.web.dev
3. **Test mobile**: Chrome DevTools → Toggle device toolbar (F12 → Ctrl+Shift+M)
4. For offline fonts, download and self-host Google Fonts to improve load time

---

*Isaac Fenyi Arthur — Xentage360 / Xentech — Accra, Ghana*
