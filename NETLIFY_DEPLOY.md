# Netlify Deployment Guide - UPDATED ✅

## What Was Fixed

The original configuration was missing the Netlify Functions setup. Here's what I added:

1. ✅ Created `netlify/functions/api.js` - Serverless function wrapper for Express
2. ✅ Added `serverless-http` dependency
3. ✅ Updated `netlify.toml` to route `/api/*` to the serverless function
4. ✅ Updated frontend to use relative API URLs in production

---

## Deploy to Netlify

### Option 1: Netlify CLI (Recommended)

```bash
# 1. Install Netlify CLI (if not already installed)
npm install -g netlify-cli

# 2. Login to Netlify
netlify login

# 3. Navigate to project
cd d:\EU_Funding\EU_Funding_JS

# 4. Deploy
netlify deploy --prod

# Follow the prompts:
# - Create & configure a new site? Yes
# - Team: Select your team
# - Site name: eu-grant-finder (or your choice)
# - Publish directory: client/dist
```

### Option 2: Netlify Dashboard (Drag & Drop)

1. **Build the project locally**
   ```bash
   cd d:\EU_Funding\EU_Funding_JS
   npm run build
   ```

2. **Go to Netlify Dashboard**
   - Visit https://app.netlify.com
   - Click "Add new site" → "Deploy manually"

3. **Drag & drop the entire project folder**
   - Drag `d:\EU_Funding\EU_Funding_JS` into the upload area

### Option 3: Connect to Git Repository

1. **Push to GitHub/GitLab**
   ```bash
   cd d:\EU_Funding\EU_Funding_JS
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

2. **Connect in Netlify Dashboard**
   - Click "Add new site" → "Import an existing project"
   - Choose your Git provider
   - Select the repository
   - Build settings are auto-detected from `netlify.toml`

---

## IMPORTANT: Add Environment Variables

After deployment, you MUST add your API key:

1. Go to **Site Settings** → **Environment Variables**
2. Click **Add a variable**
3. Add:
   - **Key**: `DEEPSEEK_API_KEY`
   - **Value**: `sk-ddf3f9cbfe2d41ca9f0676adc16d82b9`
   - **Scopes**: All scopes (Production, Deploy Previews, Branch deploys)
4. Click **Save**
5. **Trigger a new deploy** for changes to take effect

---

## Verify Deployment

After deployment:

1. **Visit your site URL** (e.g., `https://your-site.netlify.app`)
2. **Test the form** - Fill in organization details
3. **Submit search** - Verify results appear
4. **Check browser console** - Should see no errors

---

## Troubleshooting

### Issue: "Function not found" error

**Solution**: Make sure environment variables are set and redeploy:
```bash
netlify deploy --prod
```

### Issue: API calls failing

**Solution**: Check the browser console. The API should be calling `/api/search` (relative path).

### Issue: Build fails

**Solution**: Check build logs in Netlify dashboard. Common fixes:
- Ensure Node version is 18+ (set in `netlify.toml`)
- Run `npm install` locally first to verify dependencies

---

## Build Configuration (Already Set)

Your `netlify.toml` is configured with:

```toml
[build]
  command = "npm install && npm run build"
  publish = "client/dist"
  functions = "netlify/functions"

[build.environment]
  NODE_VERSION = "18"
```

This tells Netlify to:
- Install dependencies
- Build the Vite frontend
- Publish the `client/dist` folder
- Use Node.js 18
- Deploy serverless functions from `netlify/functions`

---

## What Happens on Netlify

1. **Frontend**: Static React app served from CDN
2. **Backend**: Express app runs as serverless function at `/.netlify/functions/api`
3. **Routing**: All `/api/*` requests are redirected to the serverless function
4. **SPA Routing**: All other requests serve `index.html` for client-side routing

---

## Next Steps

1. ✅ Deploy using one of the methods above
2. ✅ Add environment variable (`DEEPSEEK_API_KEY`)
3. ✅ Test the deployed application
4. 🎉 Share your live URL!

---

## Your Site Will Be Live At

`https://[your-site-name].netlify.app`

Example: `https://eu-grant-finder.netlify.app`
