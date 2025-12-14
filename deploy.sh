#!/bin/bash

# Quick Deployment Script for LOFAC UMSU
# Usage: ./deploy.sh [vercel|netlify|railway|vps]

set -e

DEPLOYMENT_TYPE=$1
PROJECT_NAME="lofac-umsu"

echo "🚀 Starting deployment of $PROJECT_NAME..."

case $DEPLOYMENT_TYPE in
  "vercel")
    echo "📦 Deploying to Vercel..."
    if ! command -v vercel &> /dev/null; then
        echo "📥 Installing Vercel CLI..."
        npm install -g vercel
    fi
    
    echo "🔐 Login to Vercel..."
    vercel login
    
    echo "🚀 Deploying..."
    vercel --prod
    echo "✅ Deployed to Vercel!"
    ;;
    
  "netlify")
    echo "📦 Deploying to Netlify..."
    if ! command -v netlify &> /dev/null; then
        echo "📥 Installing Netlify CLI..."
        npm install -g netlify-cli
    fi
    
    echo "🏗️ Building project..."
    npm run build
    
    echo "🚀 Deploying..."
    netlify deploy --prod --dir=.next
    echo "✅ Deployed to Netlify!"
    ;;
    
  "railway")
    echo "📦 Deploying to Railway..."
    if ! command -v railway &> /dev/null; then
        echo "📥 Installing Railway CLI..."
        npm install -g @railway/cli
    fi
    
    echo "🔐 Login to Railway..."
    railway login
    
    echo "🚀 Deploying..."
    railway up
    echo "✅ Deployed to Railway!"
    ;;
    
  "vps")
    echo "🖥️ Preparing for VPS deployment..."
    
    echo "📦 Building project..."
    npm run build
    
    echo "📁 Creating deployment package..."
    tar -czf $PROJECT_NAME.tar.gz --exclude='.git' --exclude='node_modules' .
    
    echo "📋 Deployment Instructions:"
    echo "1. Upload $PROJECT_NAME.tar.gz to your VPS"
    echo "2. Extract: tar -xzf $PROJECT_NAME.tar.gz"
    echo "3. Install dependencies: npm ci --production"
    echo "4. Start with PM2: pm2 start npm --name $PROJECT_NAME -- start"
    echo "5. Configure Nginx reverse proxy"
    echo "6. Setup SSL with Let's Encrypt"
    ;;
    
  *)
    echo "❌ Unknown deployment type: $DEPLOYMENT_TYPE"
    echo "Usage: ./deploy.sh [vercel|netlify|railway|vps]"
    exit 1
    ;;
esac

echo ""
echo "🎉 Deployment completed!"
echo ""
echo "📋 Next Steps:"
echo "1. Set up environment variables in hosting dashboard"
echo "2. Configure custom domain"
echo "3. Set up SSL certificate"
echo "4. Configure monitoring and analytics"
echo "5. Set up regular backups"
echo ""
echo "🔗 Useful Links:"
echo "- Vercel: https://vercel.com/dashboard"
echo "- Netlify: https://app.netlify.com"
echo "- Railway: https://railway.app"
echo "- Domain: Configure DNS to point to your hosting"