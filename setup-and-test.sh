#!/bin/bash

# Setup and Test Script for Phase 2 Migration
echo "🚀 Setting up SMC Components migration..."

# Step 1: Build SMC Components
echo ""
echo "📦 Step 1: Building SMC Components..."
cd smc-components
if [ ! -d "node_modules" ]; then
  echo "  Installing SMC Components dependencies..."
  npm install
fi
echo "  Building SMC Components..."
npm run build
cd ..

# Step 2: Install main project dependencies
echo ""
echo "📦 Step 2: Installing project dependencies..."
npm install

# Step 3: Type check
echo ""
echo "🔍 Step 3: Running TypeScript type check..."
npm run type-check

# Step 4: Start dev server
echo ""
echo "✅ Setup complete!"
echo ""
echo "🎯 To start the development server, run:"
echo "   npm run dev"
echo ""
echo "📋 Then test the following:"
echo "   - Header component renders correctly"
echo "   - Footer component renders correctly"
echo "   - Navigation links work"
echo "   - 'New Project' button works"
echo ""
echo "💡 See TESTING_GUIDE.md for detailed testing checklist"


