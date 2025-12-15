# Deployment Guide

## ✅ GitHub Setup Complete

Your code has been successfully pushed to:
**https://github.com/santhu587/santhosh_chandra**

## 🚀 Deploy to Vercel

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel**: https://vercel.com
2. **Sign in** with your GitHub account
3. **Click "Add New Project"**
4. **Import your repository**: `santhu587/santhosh_chandra`
5. **Configure Project**:
   - Framework Preset: **Vite**
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `dist` (auto-detected)
6. **Click "Deploy"**

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd /Users/santhoshchandra/Desktop/Mypr/Resume
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? santhosh_chandra
# - Directory? ./
# - Override settings? No
```

### Vercel Configuration

The project includes `vercel.json` with:
- Build command: `npm run build`
- Output directory: `dist`
- Framework: Vite
- SPA routing support

### Environment Variables

No environment variables needed for this project.

### After Deployment

1. Vercel will provide you with a URL like: `https://santhuportpolioo.vercel.app`
2. You can add a custom domain in Vercel settings
3. Every push to `main` branch will auto-deploy

## 📝 Notes

- The resume PDF and photo are in the `public` folder and will be served correctly
- All assets are optimized for production
- The site is fully responsive and works on all devices

## 🔄 Updating Your Portfolio

To update your portfolio:

```bash
git add .
git commit -m "Update portfolio"
git push
```

Vercel will automatically rebuild and deploy your changes!

