# ⚡ DESPLIEGUE RÁPIDO EN VERCEL - Pasos Resumidos

## 🎯 Objetivo
Desplegar la aplicación en Vercel en 10 minutos

---

## ✅ PRE-REQUISITOS (5 min)

### 1. Verificar que todo funciona localmente

```bash
cd /Users/iglesiammmboston/Desarrollo/miembros-iglesia/iglesia-registry-app

# ✅ Sin errores
npm run lint

# ✅ Build exitoso
npm run build

# ✅ Previsualizar
npm run preview
```

Si todo está ✅, continuar al siguiente paso.

---

## 📦 PASO 1: Subir Código a GitHub (2 min)

### 1.1 Si es la PRIMERA VEZ:

```bash
# Ir a carpeta
cd /Users/iglesiammmboston/Desarrollo/miembros-iglesia/iglesia-registry-app

# Inicializar git
git init
git add .
git commit -m "🚀 Initial commit - Production ready"
```

### 1.2 Crear Repositorio en GitHub

1. Ir a https://github.com/new
2. Nombre: `iglesia-registry-app`
3. Descripción: `Sistema de Gestión de Miembros`
4. Seleccionar: **Public** (para Vercel gratis)
5. Crear

### 1.3 Conectar Repositorio

```bash
# Copiar la URL del repositorio (ej: https://github.com/TU_USUARIO/iglesia-registry-app.git)
# Luego:

git remote add origin https://github.com/TU_USUARIO/iglesia-registry-app.git
git branch -M main
git push -u origin main
```

**Reemplaza `TU_USUARIO` con tu usuario de GitHub**

---

## 🚀 PASO 2: Desplegar en Vercel (3 min)

### 2.1 Crear Cuenta Vercel

1. Ir a https://vercel.com
2. Clic en **"Sign Up"**
3. Seleccionar **"Continue with GitHub"**
4. Autorizar

### 2.2 Importar Proyecto

1. En Vercel Dashboard → **"New Project"**
2. Seleccionar el repositorio `iglesia-registry-app`
3. Clic en **"Import"**

### 2.3 Configurar Variables de Entorno

En la pantalla de configuración:

**Settings → Environment Variables**

Copiar y pegar cada variable (desde `.env.local.example`):

```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
VITE_APP_ID = default-app-id
```

Luego: **"Deploy"**

---

## 🔒 PASO 3: Configurar Firebase (2 min)

### 3.1 Autorizar Dominio Vercel

1. Firebase Console → Tu Proyecto
2. Autenticación → Sign-in method
3. Desplazar a **"Authorized domains"**
4. Agregar: `iglesia-registry-app.vercel.app`

### 3.2 Verificar Reglas Firestore

1. Firestore Database → Reglas
2. Copiar esto:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /artifacts/{appId}/users/{userId}/{document=**} {
      allow read, write: if request.auth != null;
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

3. Publicar

---

## ✨ PASO 4: Verificar Deployment (2 min)

### 4.1 Esperar Deployment

En Vercel, esperar a que aparezca **"✓ Production"** (verde)

Tiempo típico: 1-3 minutos

### 4.2 Probar la URL

1. Clic en la URL: `https://iglesia-registry-app.vercel.app`
2. Debe verse la pantalla de login

### 4.3 Probar Funcionalidad

- [ ] Login con: `admin@iglesia.com` / `Admin123!`
- [ ] Crear un registro
- [ ] Verificar en Firestore que se guardó
- [ ] Cerrar sesión
- [ ] Login con otro usuario

---

## 📋 PASO 5: Verificación Checklist

- [ ] Código en GitHub
- [ ] Vercel importó el proyecto
- [ ] Environment Variables configuradas
- [ ] Deployment completado (✓)
- [ ] URL accesible
- [ ] Login funciona
- [ ] Datos se guardan en Firestore
- [ ] Firestore Authorized domain configurado

---

## 🎉 ¡LISTO!

Tu aplicación está en vivo en: **https://iglesia-registry-app.vercel.app**

**Comparte esta URL con tu iglesia** 🙏

---

## 🔄 Hacer Cambios y Actualizar

Cuando hagas cambios en el código:

```bash
# Hacer cambios locales
# ... editar archivos ...

# Verificar localmente
npm run dev
npm run lint
npm run build

# Subir a GitHub
git add .
git commit -m "Descripción del cambio"
git push origin main
```

**Vercel detectará automáticamente los cambios y hará redeploy** ✨

---

## 🆘 Solución Rápida de Problemas

### Error: Variables no configuradas
**Solución**: Vercel → Settings → Environment Variables → Agregar todas

### Error: Build falla
**Solución**: Ejecutar `npm run build` localmente para ver el error

### Dominio no autorizado en Firebase
**Solución**: Firebase → Autenticación → Authorized domains → Agregar `vercel.app`

### Datos no se guardan
**Solución**: Verificar Firestore Rules están correctas

---

## 📞 URLs Importantes

- **Tu App**: https://iglesia-registry-app.vercel.app
- **Firebase Console**: https://console.firebase.google.com
- **GitHub Repo**: https://github.com/TU_USUARIO/iglesia-registry-app
- **Vercel Dashboard**: https://vercel.com/dashboard

---

## ✅ Resultado Final

```
✅ App en producción
✅ Datos sincronizados con Firebase
✅ Usuarios autenticados
✅ 0 errores
✅ URL pública
✅ Sesiones persistentes
✅ Listo para usar
```

**¡Felicidades! 🚀 Tu aplicación está lista para que tu iglesia la use!**

