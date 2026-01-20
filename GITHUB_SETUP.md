# 🐙 GitHub Repository Setup Guide

## 📋 Prerequisites

Before you can push to GitHub, you need to install Git. Here are the options:

### Option 1: Install Git for Windows (Recommended)

1. **Download Git for Windows**: https://git-scm.com/download/win
2. **Run installer** and follow the setup wizard
3. **Choose "Use Git from the Windows Command Prompt"** during installation
4. **Restart your computer** after installation

### Option 2: Install GitHub Desktop (Easier)

1. **Download GitHub Desktop**: https://desktop.github.com/
2. **Install** and follow the setup wizard
3. **Clone your repository** using the Desktop app
4. **Work** with a user-friendly interface

### Option 3: Use GitHub CLI (Advanced)

1. **Install Git for Windows** (as above)
2. **Use Git Bash** that comes with Git for Windows
3. **Command-line operations** with full Git functionality

---

## 🚀 Quick Setup Commands

Once Git is installed, open **Command Prompt** or **PowerShell** and run:

```bash
# Navigate to your project directory
cd "C:\Users\HP\Desktop\website\green-power-hub-main\green-power-hub-main"

# Initialize Git repository
git init

# Add all files to Git
git add .

# Make initial commit
git commit -m "Initial commit: Exotic Green Power website with animated stats and SEO optimization"

# Create main branch
git branch -M main

# Add GitHub remote (replace with your actual GitHub URL)
git remote add origin https://github.com/Joshuamuhali/Exotic-Green-Power-Enterprises-.git

# Push to GitHub
git push -u origin main
```

---

## 📁 Repository Structure After Setup

```
Exotic-Green-Power-Enterprises-/
├── .git/                 # Git repository data
├── public/               # Static assets
├── src/                  # Source code
├── package.json          # Dependencies
├── README.md             # Documentation
└── GITHUB_SETUP.md      # This guide
```

---

## 🔧 Configuration Files

### .gitignore (Recommended)
```gitignore
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Build outputs
dist/
build/

# Environment
.env
.env.local
.env.production

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db
*.log
```

### GitHub Pages Setup (If using GitHub Pages)
```bash
# Install GitHub Pages CLI
npm install -g gh-pages

# Deploy to GitHub Pages
npm run build
npx gh-pages -d dist
```

---

## 📱 Repository URL

Once pushed, your repository will be available at:
**https://github.com/Joshuamuhali/Exotic-Green-Power-Enterprises-**

---

## 🎯 Next Steps

1. **Install Git** using one of the options above
2. **Clone this repository** to your local machine
3. **Make your changes** and commit them
4. **Push to GitHub** to share with the world

---

## 💡 Pro Tips

- **Use meaningful commit messages** - Describe what you changed
- **Create branches** for new features before merging to main
- **Use pull requests** for collaborative development
- **Keep README updated** - Document new features and changes
- **Regular backups** - Push frequently to avoid data loss

---

## 🆘 Need Help?

If you encounter any issues during setup, feel free to:
- **Check Git documentation**: https://git-scm.com/doc
- **GitHub Support**: https://support.github.com
- **Create an issue**: In your repository on GitHub

---

**🌱 Ready to share your Exotic Green Power website with the world!**
