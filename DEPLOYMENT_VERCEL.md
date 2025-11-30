# 🚀 Despliegue en Vercel - Guía Completa

## 📋 Requisitos Previos

Antes de desplegar, asegúrate de tener:

- ✅ Cuenta en GitHub (para conectar el repositorio)
- ✅ Cuenta en Vercel (gratis en https://vercel.com)
- ✅ Git instalado y configurado
- ✅ Proyecto funcional en desarrollo local
- ✅ Firebase configurado y funcionando

---

## 🔧 Paso 1: Preparar el Código para Producción

### 1.1 Verificar que todo está en orden

```bash
# Ir a la carpeta del proyecto
cd /Users/iglesiammmboston/Desarrollo/miembros-iglesia/iglesia-registry-app

# Ejecutar linting (verificar 0 errores)
npm run lint

# Hacer build de producción
npm run build

# Previsualizar la build
npm run preview
```

Si todo funciona correctamente, verás:
- ✅ 0 errores de linting
- ✅ Build completada sin errores
- ✅ Preview funcionando

### 1.2 Crear archivo `.gitignore`

Si no existe, crea o verifica que tenga:

```
# Dependencies
node_modules/
.pnp
.pnp.js

# Production
/dist

# Misc
.DS_Store
.env.local
.env.local.example
*.pem

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Editor directories and files
.idea
.vscode
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
```

---

## 📦 Paso 2: Subir Código a GitHub

### 2.1 Inicializar Git (si no lo está)

```bash
cd /Users/iglesiammmboston/Desarrollo/miembros-iglesia/iglesia-registry-app

# Inicializar git
git init

# Agregar todos los archivos
git add .

# Crear primer commit
git commit -m "🚀 Versión inicial - Autenticación y Firestore configurados"
```

### 2.2 Crear Repositorio en GitHub

1. Ir a https://github.com/new
2. Nombre del repositorio: `iglesia-registry-app`
3. Descripción: `Sistema de Gestión de Miembros de Iglesia con React, Firebase y Vercel`
4. Seleccionar "Public" o "Private" según prefieras
5. Crear el repositorio

### 2.3 Conectar Repositorio Local con GitHub

```bash
# Agregar remote origin
git remote add origin https://github.com/TU_USUARIO/iglesia-registry-app.git

# Cambiar rama a main
git branch -M main

# Hacer push del código
git push -u origin main
```

**Nota**: Reemplaza `TU_USUARIO` con tu usuario de GitHub.

---

## ☁️ Paso 3: Configurar Vercel

### 3.1 Crear Cuenta en Vercel

1. Ir a https://vercel.com
2. Hacer clic en "Sign Up"
3. Seleccionar "Continue with GitHub"
4. Autorizar la conexión

### 3.2 Importar Proyecto en Vercel

1. En el dashboard de Vercel, hacer clic en **"New Project"** o **"Add New"**
2. Seleccionar **"Import Git Repository"**
3. Buscar y seleccionar `iglesia-registry-app`
4. Hacer clic en **"Import"**

### 3.3 Configurar Variables de Entorno

En la pantalla de configuración del proyecto:

1. Ir a **"Environment Variables"**
2. Agregar las siguientes variables (copiar del `.env.local`):

```
VITE_FIREBASE_API_KEY = [tu_api_key]
VITE_FIREBASE_AUTH_DOMAIN = [tu_auth_domain]
VITE_FIREBASE_PROJECT_ID = [tu_project_id]
VITE_FIREBASE_STORAGE_BUCKET = [tu_storage_bucket]
VITE_FIREBASE_MESSAGING_SENDER_ID = [tu_messaging_sender_id]
VITE_FIREBASE_APP_ID = [tu_app_id]
VITE_APP_ID = default-app-id
```

3. Hacer clic en **"Deploy"**

---

## 🔐 Paso 4: Configurar Firebase para Producción

### 4.1 Actualizar Reglas de Firestore

Para mayor seguridad en producción, actualizar las reglas:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Permitir lectura/escritura en artifacts solo si está autenticado
    match /artifacts/{appId}/users/{userId}/{document=**} {
      allow read, write: if request.auth != null;
    }
    
    // Fallback: denegar todo lo demás
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### 4.2 Configurar Authentication en Firebase

1. Ir a Firebase Console → Autenticación
2. Ir a **"Authorized domains"** (Dominios autorizados)
3. Agregar el dominio de Vercel:
   - Formato: `[nombre-app].vercel.app`
   - Ejemplo: `iglesia-registry-app.vercel.app`

### 4.3 Habilitar métodos de autenticación

Verificar que está habilitado:
- ✅ Email/Contraseña
- ✅ Anónimo (opcional)

---

## 🎯 Paso 5: Actualizar `.env.local.example`

Para que otros usuarios sepan qué variables configurar:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here

# App Configuration
VITE_APP_ID=default-app-id
VITE_INITIAL_AUTH_TOKEN=
```

---

## 🚀 Paso 6: Hacer el Deployment

### 6.1 Opción A: Desde Vercel Dashboard

1. En Vercel, ir a tu proyecto
2. Ver que aparece la opción **"Deploy"** automáticamente
3. Si ya está configurado, puede hacer deploy ahora
4. Esperar a que se complete (2-5 minutos)

### 6.2 Opción B: Hacer cambios y hacer push

Cuando hagas cambios en el código:

```bash
# Hacer cambios locales
# ... editar archivos ...

# Verificar que funciona
npm run dev
npm run lint
npm run build

# Hacer commit
git add .
git commit -m "Descripción de cambios"

# Hacer push a GitHub
git push origin main
```

Vercel automáticamente detectará los cambios y hará redeploy.

---

## ✅ Verificar Deployment

### 7.1 Acceder a la URL Desplegada

Una vez completado el deployment:

1. Vercel te mostrará la URL: `https://iglesia-registry-app.vercel.app`
2. Abre la URL en el navegador
3. Deberías ver la pantalla de login

### 7.2 Probar Funcionalidad

1. **Login**: Inicia sesión con:
   - Email: `admin@iglesia.com`
   - Contraseña: `Admin123!`

2. **Crear registro**: Completa el formulario y guarda

3. **Verificar en Firebase**: 
   - Ve a Firebase Console
   - Abre Firestore
   - Debe verse el registro guardado

4. **Cambiar de usuario**: Cierra sesión e inicia con otro usuario

---

## 🔄 Flujo de CI/CD en Vercel

```
Local → Git Push
  ↓
GitHub (almacenar código)
  ↓
Vercel (detectar cambios automáticamente)
  ↓
Build automático
  ↓
Test y verificaciones
  ↓
Deployment a producción
  ↓
URL disponible: iglesia-registry-app.vercel.app
```

---

## 📊 Dominios Personalizados (Opcional)

Si quieres usar un dominio personalizado:

### Opción 1: Dominio en Vercel

1. En Vercel → Proyecto → Settings → Domains
2. Agregar un dominio personalizado
3. Seguir las instrucciones para configurar DNS

### Opción 2: Dominio Comprado Externo

1. Comprar dominio en GoDaddy, Namecheap, etc.
2. Configurar nameservers de Vercel
3. Agregar dominio en Vercel

---

## 🔒 Seguridad en Producción

### Recomendaciones:

1. **Variables de Entorno**:
   - ✅ Nunca hacer commit de `.env.local`
   - ✅ Usar Vercel Environment Variables
   - ✅ Diferentes variables para dev y prod

2. **Firebase**:
   - ✅ Configurar Firestore Rules correctamente
   - ✅ Habilitar autenticación
   - ✅ Monitorear uso en Firebase Console

3. **Código**:
   - ✅ Ejecutar linting antes de deploy
   - ✅ Hacer build de prueba localmente
   - ✅ Testear en preview antes de producción

4. **Datos**:
   - ✅ Hacer backups regulares de Firestore
   - ✅ Monitorear tráfico en Firebase
   - ✅ Configurar alertas en Firebase

---

## 🆘 Solución de Problemas

### Problema 1: Error "VITE_* variables no configuradas"

**Solución**: 
- Verificar que variables están en Vercel Environment Variables
- Hacer redeploy del proyecto

### Problema 2: Error de Firebase en producción

**Solución**:
- Verificar que el dominio `vercel.app` está en Firebase Authorized domains
- Checkear las Firestore Rules

### Problema 3: Build falla en Vercel

**Solución**:
- Ejecutar `npm run build` localmente para ver el error
- Ver logs en Vercel → Deployments

### Problema 4: Datos no se guardan

**Solución**:
- Verificar que Firebase está bien configurado
- Revisar Firestore Rules
- Verificar que usuario está autenticado

### Problema 5: Sesión no persiste

**Solución**:
- Verificar localStorage está habilitado
- Revisar que `browserLocalPersistence` está configurado

---

## 📈 Monitoreo en Producción

### Firebase Console

Monitorea regularmente:
- **Authentication**: Usuarios activos, métodos de auth
- **Firestore**: Uso de datos, límites
- **Performance**: Latencia de lecturas/escrituras

### Vercel Analytics

En Vercel Dashboard:
- Ver performance del sitio
- Monitorear status de deployments
- Ver logs de errores

---

## 🎯 Checklist Final de Deployment

- [ ] Código verificado sin errores (`npm run lint`)
- [ ] Build funciona localmente (`npm run build`)
- [ ] Git initialized y repositorio creado
- [ ] Código pushed a GitHub
- [ ] Cuenta Vercel creada
- [ ] Proyecto importado en Vercel
- [ ] Environment Variables configuradas
- [ ] Firebase rules actualizadas
- [ ] Dominio autorizado en Firebase
- [ ] Deployment completado
- [ ] URL accesible y funcional
- [ ] Login probado
- [ ] Guardar datos probado
- [ ] Firestore recibe datos correctamente

---

## 🚀 Siguientes Pasos en Producción

1. **Usuarios Reales**: Crear usuarios para tu iglesia
2. **Datos Iniciales**: Importar lista de miembros
3. **Personalización**: Ajustar nombres de campos, grupos, etc.
4. **Capacitación**: Entrenar a usuarios
5. **Monitoreo**: Revisar logs regularmente

---

## 📞 URLs Útiles

- **Vercel**: https://vercel.com
- **GitHub**: https://github.com
- **Firebase Console**: https://console.firebase.google.com
- **Tu App**: https://iglesia-registry-app.vercel.app

---

## 💾 Notas Importantes

1. **Vercel Gratis**: Incluye 100 GB de bandwidth al mes (suficiente para iglesia)
2. **Firebase Gratis**: Sparks plan incluye 1 GB de almacenamiento
3. **CI/CD Automático**: Cada push a `main` redeploy automáticamente
4. **Preview URLs**: Cada PR crea una URL de preview automáticamente

---

## ✅ ¡LISTO PARA PRODUCCIÓN!

Tu aplicación está lista para desplegar.

Sigue los pasos anteriores y ¡tendrás tu app en línea en minutos! 🎉

