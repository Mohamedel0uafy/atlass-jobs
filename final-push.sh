#!/bin/bash

# Final push script with token authentication helper

echo "🚀 Atlass-Jobs - Final Push to GitHub"
echo "======================================"
echo ""
echo "Repository: https://github.com/Mohamedel0uafy/atlass-jobs"
echo ""
echo "⚠️  You need a GitHub Personal Access Token to push."
echo ""
echo "📝 How to get a token:"
echo "   1. Go to: https://github.com/settings/tokens"
echo "   2. Click 'Generate new token (classic)'"
echo "   3. Check 'repo' scope"
echo "   4. Generate and COPY the token"
echo ""
echo "═══════════════════════════════════════════════════════"
echo ""

read -p "Do you have a Personal Access Token? (y/n): " HAS_TOKEN

if [ "$HAS_TOKEN" != "y" ]; then
    echo ""
    echo "❌ You need a token to continue."
    echo ""
    echo "👉 Generate one here: https://github.com/settings/tokens"
    echo ""
    echo "Then run this script again."
    exit 1
fi

echo ""
echo "═══════════════════════════════════════════════════════"
echo ""
echo "🔐 When prompted:"
echo "   Username: Mohamedel0uafy"
echo "   Password: [paste your token]"
echo ""
echo "═══════════════════════════════════════════════════════"
echo ""
read -p "Press Enter to push to GitHub..."

echo ""
echo "🚀 Pushing to GitHub..."
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "═══════════════════════════════════════════════════════"
    echo "✅ SUCCESS! Your project is now on GitHub!"
    echo "═══════════════════════════════════════════════════════"
    echo ""
    echo "📍 Repository URL:"
    echo "   https://github.com/Mohamedel0uafy/atlass-jobs"
    echo ""
    echo "🎉 Next steps:"
    echo "   1. Visit your repository"
    echo "   2. Add a description"
    echo "   3. Add topics (laravel, react, job-board)"
    echo "   4. Share your project!"
    echo ""
else
    echo ""
    echo "═══════════════════════════════════════════════════════"
    echo "❌ Push failed. Check the error above."
    echo "═══════════════════════════════════════════════════════"
    echo ""
    echo "💡 Common solutions:"
    echo "   1. Make sure you used your token, not password"
    echo "   2. Check token has 'repo' permissions"
    echo "   3. Try: gh auth login (if you have GitHub CLI)"
    echo ""
    echo "📚 See PUSH_INSTRUCTIONS.md for detailed help"
    echo ""
fi
