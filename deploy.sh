#!/bin/bash

echo "🚀 Deployment Started"

cd /var/www/groovsta || exit

# Pull latest code
git reset --hard
git pull origin main

# Install dependencies
npm install

# Build project
npm run build

echo "✅ Deployment Finished"
