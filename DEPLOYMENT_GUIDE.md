# 🚀 GitHub Pages Deployment Guide

## Prerequisites
- GitHub account
- Git installed on your computer
- Node.js installed (you already have v25.2.1)

---

## 📋 Step-by-Step Deployment Instructions

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click the **"+"** icon (top right) → **"New repository"**
3. **Repository name**: `burnt-letter-app` (or your preferred name)
4. **Visibility**: Select **"Public"** (required for free GitHub Pages)
5. **DO NOT** check "Add a README file"
6. Click **"Create repository"**

---

### Step 2: Connect Local Repository to GitHub

Open your terminal in the `burnt-letter-app` folder and run:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Birthday app with burnt letter"

# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/burnt-letter-app.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Important**: Replace `YOUR_USERNAME` with your actual GitHub username!

---

### Step 3: Update vite.config.js

**IMPORTANT**: Open `vite.config.js` and update the `base` path:

```javascript
base: '/YOUR_REPOSITORY_NAME/',
```

Replace `YOUR_REPOSITORY_NAME` with your actual repository name (e.g., `burnt-letter-app`).

If your repository name is different from `burnt-letter-app`, you MUST update this!

---

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **"Settings"** tab
3. Click **"Pages"** in the left sidebar
4. Under **"Build and deployment"**:
   - **Source**: Select **"GitHub Actions"**
5. That's it! No need to select a branch.

---

### Step 5: Deploy

Every time you push to the `main` branch, GitHub Actions will automatically build and deploy your site!

```bash
# Make any changes, then:
git add .
git commit -m "Your commit message"
git push
```

The deployment will start automatically. You can watch the progress:
- Go to your repository on GitHub
- Click the **"Actions"** tab
- You'll see the deployment workflow running

---

### Step 6: Access Your Site

After deployment completes (usually 1-2 minutes), your site will be available at:

```
https://YOUR_USERNAME.github.io/YOUR_REPOSITORY_NAME/
```

For example:
- If your username is `john` and repository is `burnt-letter-app`:
- Your site will be at: `https://john.github.io/burnt-letter-app/`

---

## 🎉 That's It!

Your birthday app is now live on the internet! 🎂✨

---

## 🔧 Troubleshooting

### Issue: Site shows 404 or blank page
**Solution**: Make sure the `base` path in `vite.config.js` matches your repository name exactly.

### Issue: Images not loading
**Solution**: Check that all image paths are correct and images are in the `src/assets/` folder.

### Issue: Deployment failed
**Solution**: 
1. Check the Actions tab for error messages
2. Make sure all dependencies are in `package.json`
3. Try running `npm run build` locally to check for errors

---

## 📝 Manual Deployment (Alternative Method)

If you prefer manual deployment instead of GitHub Actions:

```bash
# Build the project
npm run build

# Install gh-pages package
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "vite build && gh-pages -d dist"

# Deploy
npm run deploy
```

Then in GitHub Settings → Pages, select:
- **Source**: Deploy from a branch
- **Branch**: `gh-pages` / `root`

---

## 🎨 Customization

To change the repository name later:
1. Update `base` in `vite.config.js`
2. Commit and push changes
3. GitHub Actions will redeploy automatically

---

## 📞 Need Help?

If you encounter any issues:
1. Check the Actions tab for deployment logs
2. Verify all file paths are correct
3. Make sure the repository is public
4. Check that GitHub Pages is enabled in Settings

---

**Happy Deploying! 🚀**

