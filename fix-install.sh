#!/bin/bash

# Script para corrigir problemas de instalação do npm

echo "🔧 Limpando cache do npm..."
npm cache clean --force

echo "🗑️  Removendo node_modules e package-lock.json..."
rm -rf node_modules
rm -f package-lock.json

echo "📦 Reinstalando dependências..."
npm install

echo "✅ Instalação concluída!"
echo ""
echo "Para iniciar o app, execute:"
echo "  npm start"

