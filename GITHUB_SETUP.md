# GitHub Repository Setup Guide

Follow these steps to create a GitHub repository and push your code.

## Step 1: Create GitHub Repository

1. **Go to GitHub**: Open https://github.com in your browser
2. **Sign in** to your GitHub account (or create one if you don't have it)
3. **Click the "+" icon** in the top right corner
4. **Select "New repository"**

## Step 2: Configure Repository Settings

Fill in the repository details:

- **Repository name**: `tcsa` (or any name you prefer)
- **Description**: "Thematic Clustering & Sentiment Analysis"
- **Visibility**: 
  - Choose **Private** (recommended for personal projects)
  - Or **Public** (if you want to share it)
- **DO NOT** check "Initialize this repository with a README" (we already have files)
- **DO NOT** add .gitignore or license (we already have them)

5. **Click "Create repository"**

## Step 3: Push Your Code to GitHub

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

### Option A: If you haven't committed yet (First time setup)

```bash
# Make sure you're in the project directory
cd /Users/anshul.meshram/Documents/tcsa

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit"

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/tcsa.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Option B: If you already committed locally

```bash
# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/tcsa.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 4: Verify

1. Go back to your GitHub repository page
2. You should see all your files uploaded
3. The README.md should be visible on the repository homepage

## Troubleshooting

### Authentication Issues

If you get authentication errors when pushing:

**Option 1: Use Personal Access Token (Recommended)**
1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token"
3. Give it a name and select scopes: `repo` (full control)
4. Copy the token
5. When prompted for password, paste the token instead

**Option 2: Use SSH (Advanced)**
```bash
# Generate SSH key (if you don't have one)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add SSH key to GitHub
# Copy the public key: cat ~/.ssh/id_ed25519.pub
# Add it to GitHub → Settings → SSH and GPG keys

# Change remote URL to SSH
git remote set-url origin git@github.com:YOUR_USERNAME/tcsa.git
```

### Wrong Remote URL

If you added the wrong remote URL:
```bash
# Remove current remote
git remote remove origin

# Add correct remote
git remote add origin https://github.com/YOUR_USERNAME/tcsa.git
```

### Push Rejected

If push is rejected:
```bash
# Pull first (if repository has files)
git pull origin main --allow-unrelated-histories

# Then push
git push -u origin main
```

## Next Steps

After successfully pushing to GitHub:

1. ✅ Your code is now on GitHub
2. ✅ Proceed to Vercel deployment (see VERCEL_DEPLOYMENT.md)

## Useful Git Commands

```bash
# Check status
git status

# See commit history
git log

# Add specific file
git add filename

# Commit changes
git commit -m "Your commit message"

# Push changes
git push

# Pull latest changes
git pull
```

