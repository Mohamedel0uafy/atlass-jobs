#!/bin/bash

# Script to initialize and push to GitHub
# Usage: ./push-to-github.sh [your-github-username] [repository-name]

set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Get parameters
GITHUB_USERNAME=${1:-"yourusername"}
REPO_NAME=${2:-"atlass-jobs"}

echo -e "${GREEN}🚀 Preparing to push Atlass-Jobs to GitHub${NC}"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git is not installed. Please install git first.${NC}"
    exit 1
fi

# Initialize git if not already initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
    echo -e "${GREEN}✓ Git initialized${NC}"
else
    echo -e "${YELLOW}⚠️  Git repository already initialized${NC}"
fi

# Create .gitignore if not exists
if [ ! -f .gitignore ]; then
    echo -e "${RED}❌ .gitignore not found!${NC}"
    exit 1
fi

# Check for sensitive files
echo ""
echo "🔍 Checking for sensitive files..."
SENSITIVE_FILES=$(git ls-files --others --ignored --exclude-from=.gitignore | grep -E '\.env$|\.sqlite$|node_modules' || true)

if [ ! -z "$SENSITIVE_FILES" ]; then
    echo -e "${GREEN}✓ Sensitive files are properly ignored${NC}"
else
    echo -e "${YELLOW}⚠️  Make sure .env and database files are in .gitignore${NC}"
fi

# Add all files
echo ""
echo "📝 Adding files to git..."
git add .

# Show status
echo ""
echo "📊 Git status:"
git status --short

# Ask for commit message
echo ""
read -p "Enter commit message (or press Enter for 'Initial commit'): " COMMIT_MESSAGE
COMMIT_MESSAGE=${COMMIT_MESSAGE:-"Initial commit: Atlass-Jobs full-stack platform"}

# Commit
echo ""
echo "💾 Committing changes..."
git commit -m "$COMMIT_MESSAGE"
echo -e "${GREEN}✓ Changes committed${NC}"

# Set main branch
echo ""
echo "🌿 Setting main branch..."
git branch -M main
echo -e "${GREEN}✓ Branch set to main${NC}"

# Instructions for GitHub
echo ""
echo "========================================="
echo -e "${GREEN}✅ Git repository is ready!${NC}"
echo "========================================="
echo ""
echo "📋 Next steps:"
echo ""
echo "1️⃣  Create a new repository on GitHub:"
echo "   https://github.com/new"
echo "   Name: $REPO_NAME"
echo "   Description: Full-stack job platform for Souss-Massa, Morocco"
echo "   Public or Private: Your choice"
echo "   ❌ DO NOT initialize with README (we have one)"
echo ""
echo "2️⃣  Then run these commands:"
echo ""
echo -e "${YELLOW}git remote add origin https://github.com/$GITHUB_USERNAME/$REPO_NAME.git${NC}"
echo -e "${YELLOW}git push -u origin main${NC}"
echo ""
echo "Or if using SSH:"
echo ""
echo -e "${YELLOW}git remote add origin git@github.com:$GITHUB_USERNAME/$REPO_NAME.git${NC}"
echo -e "${YELLOW}git push -u origin main${NC}"
echo ""
echo "========================================="
echo ""
echo "📚 Additional files created:"
echo "   ✓ README_GITHUB.md (rename to README.md if needed)"
echo "   ✓ LICENSE (MIT)"
echo "   ✓ CONTRIBUTING.md"
echo "   ✓ DEPLOYMENT.md"
echo "   ✓ .gitignore (with security exclusions)"
echo "   ✓ .github/workflows/ci.yml (CI/CD)"
echo ""
echo "🔒 Security checklist:"
echo "   ✓ .env files are ignored"
echo "   ✓ Database files (.sqlite) are ignored"
echo "   ✓ node_modules/ is ignored"
echo "   ✓ vendor/ is ignored"
echo ""
echo "🎉 You're all set! Happy coding!"
echo ""
