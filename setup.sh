#!/bin/bash

# Setup script for Nestwärme Portfolio
echo "🎨 Setting up Nestwärme Portfolio development environment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first:"
    echo "   https://nodejs.org/"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Make deploy script executable
chmod +x deploy.sh

echo "✅ Setup complete!"
echo ""
echo "🚀 To start development server:"
echo "   npm start"
echo "   # or"
echo "   npm run dev"
echo ""
echo "🌐 To deploy to GitHub Pages:"
echo "   ./deploy.sh"
echo ""
echo "📖 Open index.html in your browser to view the portfolio!"
