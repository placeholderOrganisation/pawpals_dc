#!/bin/bash

echo "🚀 PawPals Daycare - Vercel Deployment Setup"
echo "============================================"

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📝 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit - PawPals Daycare Landing Page"
    git branch -M main
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already exists"
fi

# Build the project to check for errors
echo "🔧 Testing build process..."
if pnpm run build; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed. Please fix errors before deploying."
    exit 1
fi

echo ""
echo "🎯 Next Steps:"
echo "1. Push to GitHub:"
echo "   git remote add origin https://github.com/yourusername/pawpals-daycare.git"
echo "   git push -u origin main"
echo ""
echo "2. Deploy to Vercel:"
echo "   - Go to https://vercel.com"
echo "   - Import your GitHub repository"
echo "   - Add environment variables (see VERCEL_DEPLOYMENT.md)"
echo ""
echo "3. Configure domain pawpals.online:"
echo "   - Add domain in Vercel dashboard"
echo "   - Update DNS records at your registrar"
echo ""
echo "📚 See VERCEL_DEPLOYMENT.md for detailed instructions"
echo ""
echo "🌐 Your site will be live at: https://pawpals.online"