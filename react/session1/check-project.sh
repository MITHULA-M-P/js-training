#!/bin/bash
set -e

echo "=== Project Health Check ==="

if [ -d "node_modules" ]; then
  echo "✓ node_modules exists"
else
  echo "✗ node_modules missing — run: npm install"
fi

if [ -f ".env" ]; then
  echo "✓ .env file found"
else
  echo "✗ .env missing — copy from .env.example"
fi

TS_COUNT=$(find src/ -name "*.ts" -o -name "*.tsx" | wc -l | tr -d ' ')
echo "✓ Found $TS_COUNT TypeScript files in src/"

echo ""
echo "Files in src:"
find src -name "*.ts" -o -name "*.tsx"

echo ""
echo "=== Check complete ==="
