#!/bin/bash

# Deploy script for Nestwärme Portfolio
echo "🚀 Deploying Nestwärme Portfolio to GitHub Pages..."

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "❌ Error: Not in a git repository. Please run 'git init' first."
    exit 1
fi

# Add all files
git add .

# Commit changes
git commit -m "Deploy: Update portfolio with latest changes"

# Push to main branch
git push origin main

echo "✅ Deployment complete! Your site will be available at:"
echo "   https://yourusername.github.io/nestwarme-portfolio"
echo ""
echo "Note: It may take a few minutes for GitHub Pages to update."
