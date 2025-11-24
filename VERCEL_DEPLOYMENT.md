# Vercel Deployment Guide

This guide will help you deploy your React app to Vercel in just a few minutes!

## Prerequisites

- ✅ GitHub repository created (see GITHUB_SETUP.md)
- ✅ Code pushed to GitHub
- ✅ Vercel account (free tier works perfectly)

## Step 1: Sign Up for Vercel

1. Go to https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** (recommended - easiest way)
4. Authorize Vercel to access your GitHub account

## Step 2: Import Your Project

1. After signing in, you'll see the Vercel dashboard
2. Click **"Add New..."** → **"Project"**
3. You'll see a list of your GitHub repositories
4. **Find and click** on your `tcsa` repository
5. Click **"Import"**

## Step 3: Configure Project Settings

Vercel will auto-detect your Vite/React setup, but verify these settings:

### Framework Preset
- Should auto-detect as **"Vite"** ✅

### Root Directory
- Leave as **"."** (root) unless your project is in a subfolder

### Build and Output Settings
- **Build Command**: `npm run build` ✅ (should be auto-filled)
- **Output Directory**: `dist` ✅ (should be auto-filled)
- **Install Command**: `npm install` ✅ (should be auto-filled)

### Environment Variables
- Leave empty for now (add later if needed)

## Step 4: Deploy!

1. Click **"Deploy"** button
2. Wait 1-2 minutes while Vercel builds and deploys your app
3. 🎉 **Your app is live!**

## Step 5: Access Your App

After deployment:

1. Vercel will show you a **deployment URL** like:
   ```
   https://tcsa-xxxxx.vercel.app
   ```
2. Click the URL to see your live app
3. You can also find it in your Vercel dashboard

## Custom Domain (Optional)

Want to use your own domain?

1. Go to your project in Vercel dashboard
2. Click **"Settings"** → **"Domains"**
3. Enter your domain name
4. Follow Vercel's DNS configuration instructions
5. Vercel will automatically set up SSL (HTTPS) for free!

## Automatic Deployments

✨ **The best part**: Vercel automatically deploys when you push to GitHub!

- Push to `main` branch → **Production deployment**
- Create a pull request → **Preview deployment** (for testing)

## Updating Your App

To update your deployed app:

1. Make changes to your code locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your update message"
   git push
   ```
3. Vercel will **automatically** detect the push and redeploy
4. Your changes will be live in 1-2 minutes!

## Project Configuration

Your project includes a `vercel.json` file that configures:

- ✅ Build settings
- ✅ React Router support (all routes work correctly)
- ✅ Framework detection

You don't need to modify it unless you have special requirements.

## Environment Variables

If you need to add environment variables (API keys, etc.):

1. Go to your project in Vercel dashboard
2. Click **"Settings"** → **"Environment Variables"**
3. Add your variables:
   - **Name**: `VITE_API_URL` (for Vite, prefix with `VITE_`)
   - **Value**: Your actual value
   - **Environment**: Select where it applies (Production, Preview, Development)
4. Click **"Save"**
5. Redeploy for changes to take effect

## Troubleshooting

### Build Fails

**Check build logs:**
1. Go to your project in Vercel dashboard
2. Click on the failed deployment
3. Check the build logs for errors

**Common issues:**
- Missing dependencies → Check `package.json`
- TypeScript errors → Run `npm run type-check` locally first
- Build command wrong → Verify in project settings

### Routes Not Working (404 errors)

✅ Already fixed! The `vercel.json` includes rewrites for React Router.

If you still have issues:
- Make sure `vercel.json` is in your repository
- Check that the rewrite rule is correct

### App Looks Different on Vercel

- Clear browser cache
- Check browser console for errors
- Verify all assets are loading correctly

## Vercel Dashboard Features

Explore these in your Vercel dashboard:

- **Analytics**: See visitor stats (free tier available)
- **Logs**: View server logs and build logs
- **Deployments**: See all deployment history
- **Settings**: Configure domains, environment variables, etc.

## Free Tier Limits

Vercel's free tier includes:
- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Automatic SSL certificates
- ✅ Custom domains
- ✅ Preview deployments for PRs

Perfect for personal projects and small apps!

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Vercel Discord: https://vercel.com/discord
- Check deployment logs in Vercel dashboard

## Quick Reference

**Deploy URL**: Found in Vercel dashboard after deployment
**Update App**: Just push to GitHub - auto-deploys!
**Custom Domain**: Settings → Domains
**Environment Variables**: Settings → Environment Variables

