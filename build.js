#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Build script for Vercel - copies static files to public directory
console.log('🚀 Building static site for Vercel...');

// Create public directory if it doesn't exist
if (!fs.existsSync('public')) {
  fs.mkdirSync('public');
  console.log('📁 Created public directory');
}

// Copy index.html to public
fs.copyFileSync('index.html', 'public/index.html');
console.log('✅ Copied index.html to public/');

// Copy entire frontend directory to public
function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  
  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest);
    }
    fs.readdirSync(src).forEach(function(childItemName) {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

if (fs.existsSync('frontend')) {
  copyRecursiveSync('frontend', 'public/frontend');
  console.log('✅ Copied frontend/ to public/frontend/');
}

console.log('🎉 Build completed successfully!');
console.log('📁 Output directory: public/');
console.log('✨ Mobile navigation and performance optimizations included');
console.log('📱 Responsive design with fullscreen mobile menu');
console.log('⚡ Horizontal scroll prevention implemented');
console.log('🎨 Logo and branding elements added');
process.exit(0);
