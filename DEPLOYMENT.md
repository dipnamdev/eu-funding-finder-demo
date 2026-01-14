# 🚀 Quick Deployment Guide

## Choose Your Platform

### Option 1: Vercel (Recommended) ⭐

**Why Vercel?**
- Best for this setup (Express + Vite)
- Automatic serverless functions
- Zero configuration needed
- Free tier is generous

**Deploy Now:**
```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login
vercel login

# 3. Deploy from project directory
cd d:\EU_Funding\EU_Funding_JS
vercel

# 4. Add environment variable in Vercel Dashboard:
#    DEEPSEEK_API_KEY = sk-ddf3f9cbfe2d41ca9f0676adc16d82b9

# 5. Deploy to production
vercel --prod
```

---

### Option 2: Netlify

**Deploy Now:**
```bash
# 1. Install Netlify CLI
npm install -g netlify-cli

# 2. Login
netlify login

# 3. Deploy from project directory
cd d:\EU_Funding\EU_Funding_JS
netlify deploy --prod

# 4. Add environment variable in Netlify Dashboard:
#    DEEPSEEK_API_KEY = sk-ddf3f9cbfe2d41ca9f0676adc16d82b9
```

---

## Environment Variables (IMPORTANT!)

After deploying, add this in your platform's dashboard:

| Variable | Value |
|----------|-------|
| `DEEPSEEK_API_KEY` | `sk-ddf3f9cbfe2d41ca9f0676adc16d82b9` |

---

## Test Locally First

```bash
cd d:\EU_Funding\EU_Funding_JS
npm run dev
```

Open: `http://localhost:5173`

---

## That's It! 🎉

Your app will be live at:
- **Vercel**: `https://your-project.vercel.app`
- **Netlify**: `https://your-project.netlify.app`
