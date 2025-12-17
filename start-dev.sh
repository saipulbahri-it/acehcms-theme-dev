#!/bin/bash

# AcehCMS Theme Development - Quick Start Script
# Script untuk memudahkan setup dan menjalankan mock server

echo "================================================="
echo "🚀 AcehCMS Theme Development - Quick Start"
echo "================================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js belum terinstal!"
    echo "   Silakan install Node.js dari https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ NPM version: $(npm --version)"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Ask user which mode to run
echo "Pilih mode:"
echo "1) Production (npm start)"
echo "2) Development dengan auto-reload (npm run dev)"
echo ""
read -p "Masukkan pilihan (1 atau 2): " choice

case $choice in
    1)
        echo ""
        echo "🚀 Menjalankan server dalam mode production..."
        echo ""
        npm start
        ;;
    2)
        echo ""
        echo "🔧 Menjalankan server dalam mode development..."
        echo ""
        npm run dev
        ;;
    *)
        echo ""
        echo "❌ Pilihan tidak valid. Menjalankan mode production..."
        echo ""
        npm start
        ;;
esac
