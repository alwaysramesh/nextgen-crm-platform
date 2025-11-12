# GitHub Setup Guide

## Step 1: Initialize Git Repository (Done Automatically)

## Step 2: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `next-gen-crm-system`
3. Description: `Next-Gen CRM System - Masters' Union Challenge`
4. Choose: **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license
6. Click "Create repository"

## Step 3: Copy Your Repository URL

After creating, you'll see a URL like:
```
https://github.com/YOUR_USERNAME/next-gen-crm-system.git
```

Copy this URL!

## Step 4: Push Code (Commands Below)

Run these commands in order:

```bash
# Add remote (replace with your URL)
git remote add origin https://github.com/YOUR_USERNAME/next-gen-crm-system.git

# Push to GitHub
git push -u origin main
```

## GitHub Authentication

If prompted for credentials:
- Username: Your GitHub username
- Password: Use a **Personal Access Token** (not your password)

### Create Personal Access Token:
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Name: "CRM Project"
4. Select scopes: `repo` (all)
5. Click "Generate token"
6. Copy the token and use it as password

## Verification

After pushing, visit:
```
https://github.com/YOUR_USERNAME/next-gen-crm-system
```

You should see all your files!
