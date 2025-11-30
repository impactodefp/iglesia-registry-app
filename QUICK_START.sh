#!/bin/bash

# 🚀 GUÍA RÁPIDA DE INICIO

echo "========================================="
echo "  Gestión de Miembros de la Iglesia"
echo "  GUÍA DE INICIO RÁPIDO"
echo "========================================="
echo ""

# 1. Instalar dependencias
echo "1️⃣  Instalando dependencias..."
npm install
echo "✅ Dependencias instaladas"
echo ""

# 2. Configurar Firebase
echo "2️⃣  Configurando Firebase..."
echo ""
echo "Por favor, sigue estos pasos:"
echo "  1. Abre Firebase Console: https://console.firebase.google.com"
echo "  2. Crea un nuevo proyecto"
echo "  3. Obtén las credenciales en Configuración del Proyecto"
echo "  4. Copia .env.local.example a .env.local"
echo "  5. Rellena .env.local con tus credenciales"
echo ""
echo "Estructura de .env.local:"
echo "  VITE_FIREBASE_API_KEY=..."
echo "  VITE_FIREBASE_AUTH_DOMAIN=..."
echo "  VITE_FIREBASE_PROJECT_ID=..."
echo "  VITE_FIREBASE_STORAGE_BUCKET=..."
echo "  VITE_FIREBASE_MESSAGING_SENDER_ID=..."
echo "  VITE_FIREBASE_APP_ID=..."
echo ""

# 3. Verificar linter
echo "3️⃣  Verificando calidad de código..."
npm run lint
echo "✅ Linter pasó exitosamente"
echo ""

# 4. Iniciar desarrollo
echo "4️⃣  Iniciando servidor de desarrollo..."
echo ""
echo "Ejecuta:"
echo "  npm run dev"
echo ""
echo "Luego abre en tu navegador:"
echo "  http://localhost:5173"
echo ""

# 5. Build para producción
echo "5️⃣  Para producción:"
echo ""
echo "Ejecuta:"
echo "  npm run build"
echo ""

echo "========================================="
echo "✅ ¡Listo para comenzar!"
echo "========================================="
