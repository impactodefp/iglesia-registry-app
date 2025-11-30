# ⚡ REFERENCIA RÁPIDA: Firebase en 5 Minutos

## 🚀 Los 6 VALORES que NECESITAS

Estos son los 6 valores que debes copiar de Firebase:

```
1. apiKey
2. authDomain
3. projectId
4. storageBucket
5. messagingSenderId
6. appId
```

---

## 📍 DÓNDE LOS ENCUENTRAS

### ✅ En Firebase Console

```
1. Ve a: https://console.firebase.google.com
2. Selecciona tu proyecto
3. Haz clic en ⚙️ (Configuración)
4. Ve a: Configuración del Proyecto
5. Pestaña: General
6. Desplázate hacia abajo
7. Busca: "Tus aplicaciones"
8. En el recuadro Web, haz clic en </>
9. Copia el objeto firebaseConfig
```

### 🖼️ Lo que ves

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",              ◄── ESTE
  authDomain: "mi-iglesia.firebaseapp.com",  ◄── ESTE
  projectId: "mi-iglesia",           ◄── ESTE
  storageBucket: "mi-iglesia.appspot.com",   ◄── ESTE
  messagingSenderId: "123456789",    ◄── ESTE
  appId: "1:123:web:xyz"             ◄── ESTE
};
```

---

## 📝 DÓNDE LOS PONES

### Archivo: `.env.local`

```env
VITE_FIREBASE_API_KEY=AIzaSyD...
VITE_FIREBASE_AUTH_DOMAIN=mi-iglesia.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=mi-iglesia
VITE_FIREBASE_STORAGE_BUCKET=mi-iglesia.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123:web:xyz
VITE_APP_ID=default-app-id
VITE_INITIAL_AUTH_TOKEN=
```

---

## ✅ CHECKLIST RÁPIDO

- [ ] Creé proyecto en Firebase Console
- [ ] Habilité "Autenticación Anónima"
- [ ] Creé "Firestore Database" (región us-south1)
- [ ] Copié los 6 valores de credenciales
- [ ] Creé archivo `.env.local` en la carpeta del proyecto
- [ ] Pegué los 6 valores en `.env.local`
- [ ] Publiqué las reglas de Firestore
- [ ] Ejecuté `npm install`
- [ ] Ejecuté `npm run dev`
- [ ] Puedo crear registros en http://localhost:5173

---

## 💻 COMANDOS PRINCIPALES

```bash
# Instalar dependencias (una sola vez)
npm install

# Iniciar desarrollo (siempre)
npm run dev

# Ver errores
npm run lint

# Compilar para producción
npm run build
```

---

## 🔐 LOS 4 PASOS PRINCIPALES

### 1. Firebase Setup
```
https://console.firebase.google.com
  ↓
Crear Proyecto
  ↓
Habilitar Autenticación
  ↓
Crear Firestore Database
  ↓
Obtener Credenciales
```

### 2. Archivo .env.local
```
.env.local.example
  ↓
Duplicar → Renombrar a .env.local
  ↓
Pegar credenciales
  ↓
Guardar (Ctrl+S)
```

### 3. Instalar y Ejecutar
```
cd iglesia-registry-app
npm install
npm run dev
```

### 4. Abrir en Navegador
```
http://localhost:5173
  ↓
Seleccionar rol
  ↓
Crear registros
  ↓
Ver en Firebase Console
```

---

## 🆘 ERRORES MÁS COMUNES

### Error 1: "Firebase not initialized"
```
CAUSA: .env.local falta o mal configurado
SOLUCIÓN: Verifica que .env.local existe y tiene los 6 valores
```

### Error 2: "Acceso denegado a Firestore"
```
CAUSA: Reglas de Firestore no publicadas
SOLUCIÓN: Ve a Firestore → Reglas → Publicar
```

### Error 3: Variables VITE no se leen
```
CAUSA: El servidor no se reinició
SOLUCIÓN: Mata el proceso (Ctrl+C) y ejecuta npm run dev de nuevo
```

### Error 4: No veo datos en Firestore
```
CAUSA: Los datos no se sincronizaron
SOLUCIÓN: Espera 10 segundos y recarga la consola
```

---

## 📚 ARCHIVOS IMPORTANTES

```
.env.local                  ← Tus credenciales (PRIVADO)
.env.local.example         ← Plantilla de configuración
README.md                  ← Guía general
CONFIGURAR_FIREBASE.md     ← Paso a paso completo
FIREBASE_VISUAL.md         ← Con imágenes y diagrama
RESUMEN_FINAL.md           ← Overview total
```

---

## 🎯 ESTRUCTURA DE FIRESTORE

Una vez configurado, tu Firestore tendrá:

```
artifacts/
└── default-app-id/
    └── users/
        └── {TU_USER_ID}/
            ├── church_registry/
            │   └── {miembros con todos sus datos}
            └── visitation_list/
                └── {visitantes simplificados}
```

---

## 🔑 RECORDATORIOS IMPORTANTES

⚠️ **Nunca compartas:**
- apiKey
- authDomain
- projectId
- .env.local
- Acceso a Firebase Console

✅ **Debes compartir:**
- El código de la aplicación
- README.md
- CONFIGURAR_FIREBASE.md
- .env.local.example (plantilla sin valores reales)

---

## 📞 GUÍAS DISPONIBLES

1. **FIREBASE_VISUAL.md** - Paso a paso con dibujos
2. **CONFIGURAR_FIREBASE.md** - Guía completa y detallada
3. **README.md** - Información general del proyecto
4. **RESUMEN_FINAL.md** - Overview de lo que se hizo
5. **MEJORAS_IMPLEMENTADAS.md** - Cambios respecto al original

---

## 🚀 PRÓXIMO PASO

Sigue: **FIREBASE_VISUAL.md** para una guía paso a paso visual.

O sigue: **CONFIGURAR_FIREBASE.md** para instrucciones detalladas.

---

**¡Configuración rápida lista! 🎉**
