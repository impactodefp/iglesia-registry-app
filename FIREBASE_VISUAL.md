# 🔥 GUÍA VISUAL: Configurar Firebase Paso a Paso

## PASO 1️⃣: Ir a Firebase Console

### 📍 URL
```
https://console.firebase.google.com
```

### 🖼️ Lo que verás
```
┌────────────────────────────────────────┐
│  Firebase                              │
│                                        │
│  [Crear un proyecto]                   │
│  Mis proyectos: (vacío)                │
│                                        │
│  [Empezar]  [Ir a la consola]         │
└────────────────────────────────────────┘
```

---

## PASO 2️⃣: Crear Proyecto

### 🖼️ Pantalla de Creación
```
┌────────────────────────────────────────┐
│  Crear proyecto                        │
│                                        │
│  Nombre del proyecto:                  │
│  ┌──────────────────────────────────┐  │
│  │ iglesia-registry                 │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ☐ Habilitar Google Analytics         │
│  ☑ Acepto términos                    │
│                                        │
│  [Continuar]  [Atrás]                 │
└────────────────────────────────────────┘
```

### ⏳ Tiempo Espera
```
Creando proyecto... ⏳ (1-2 minutos)
```

---

## PASO 3️⃣: Habilitar Autenticación Anónima

### 🖼️ Menú Izquierdo
```
Firebase Console
├── 🏠 Descripción general
├── 🔐 Autenticación ◄── AQUÍ
├── 🗄️ Firestore Database
├── 💾 Realtime Database
├── 📁 Storage
└── ⚙️ Configuración del Proyecto
```

### 🖼️ Autenticación - Método de Acceso
```
┌────────────────────────────────────────┐
│  Métodos de acceso                     │
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 🔒 Anónimo          [✎ Editar]    ││
│  │   Estado: Deshabilitado             ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 📧 Correo/Contraseña  [✎ Editar]  ││
│  └────────────────────────────────────┘│
│                                        │
│  ... más métodos                       │
└────────────────────────────────────────┘
```

### ✅ Activar Anónimo
```
Haz clic en [✎ Editar] del método Anónimo

┌────────────────────────────────────────┐
│  Habilitar acceso anónimo              │
│                                        │
│  Habilitar:  [🟢 ON]                  │
│                                        │
│  [Guardar]  [Cancelar]                │
└────────────────────────────────────────┘
```

---

## PASO 4️⃣: Crear Firestore Database

### 🖼️ Ir a Firestore
```
Menú Izquierdo:
├── 🏠 Descripción general
├── 🔐 Autenticación
├── 🗄️ Firestore Database ◄── AQUÍ
└── ...
```

### 🖼️ Primera Vez
```
┌────────────────────────────────────────┐
│  Cloud Firestore                       │
│                                        │
│  No tienes ninguna base de datos       │
│                                        │
│  [Crear base de datos]                 │
│                                        │
│  [Importar datos]  [Más opciones]     │
└────────────────────────────────────────┘
```

### ✅ Crear Base de Datos
```
Haz clic en [Crear base de datos]

┌────────────────────────────────────────┐
│  Crear base de datos                   │
│                                        │
│  Ubicación:  [us-south1 ▼]             │
│  (Para Latinoamérica/Colombia)         │
│                                        │
│  Modo de seguridad:                    │
│  ◉ Comenzar en modo de prueba          │
│  ○ Comenzar en modo de seguridad       │
│                                        │
│  [Crear]  [Atrás]                     │
└────────────────────────────────────────┘
```

### ⏳ Tiempo Espera
```
Creando base de datos... ⏳ (1-2 minutos)
```

### 🖼️ Resultado
```
Base de datos creada ✓

┌────────────────────────────────────────┐
│  Cloud Firestore                       │
│                                        │
│  Colecciones:  (vacío)                │
│                                        │
│  [+ Agregar colección]                │
│                                        │
│  Modo de seguridad: Prueba ⚠️          │
└────────────────────────────────────────┘
```

---

## PASO 5️⃣: Obtener Credenciales

### 🖼️ Ir a Configuración
```
Haz clic en ⚙️ en la esquina superior derecha

┌────────────────────────────────────────┐
│  ⚙️ Configuración del Proyecto         │
│  ↓                                     │
│  [Configuración del Proyecto]  ◄── AQUÍ│
│  [Usuarios y permisos]                │
│  [Auditoría]                          │
│  [Integraciones]                      │
└────────────────────────────────────────┘
```

### 🖼️ Configuración del Proyecto
```
Pestaña: General

Desplázate hacia abajo hasta:

┌────────────────────────────────────────┐
│  Tus aplicaciones                      │
│                                        │
│  Aplicaciones de este proyecto:        │
│                                        │
│  Web:  [</>]  [iOS]  [Android]       │
│        ↑                               │
│     Haz clic aquí                      │
└────────────────────────────────────────┘
```

### 🖼️ Crear Aplicación Web
```
Haz clic en [</>]

┌────────────────────────────────────────┐
│  Registrar aplicación                  │
│                                        │
│  Apodo (opcional):                    │
│  ┌──────────────────────────────────┐  │
│  │ iglesia-registry-web             │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ☑ Configurar también Firebase        │
│    Hosting                             │
│                                        │
│  [Registrar aplicación]  [Atrás]      │
└────────────────────────────────────────┘
```

### 🖼️ Copiar Credenciales
```
Se abrirá una ventana con el código:

const firebaseConfig = {
  apiKey: "AIzaSyDxxxxxxxxxxxxxxxxxxx",           ◄── Copia ESTO
  authDomain: "mi-iglesia.firebaseapp.com",       ◄── Copia ESTO
  projectId: "mi-iglesia",                        ◄── Copia ESTO
  storageBucket: "mi-iglesia.appspot.com",        ◄── Copia ESTO
  messagingSenderId: "123456789",                 ◄── Copia ESTO
  appId: "1:123456789:web:xyz789abc"              ◄── Copia ESTO
};

[Copiar]  [Siguiente]  [Omitir]
```

---

## PASO 6️⃣: Crear Archivo .env.local

### 📁 En tu Editor (VS Code)

```
1. Abre la carpeta del proyecto:
   /iglesia-registry-app/

2. Haz clic derecho en .env.local.example
   
   ┌──────────────────────────┐
   │ Nuevo archivo...         │
   │ Crear carpeta...         │
   │ Copiar                   │ ◄── Opción: Duplicar
   │ Cortar                   │
   │ Eliminar                 │
   │ ...                      │
   └──────────────────────────┘

3. Se crea un archivo duplicado
   Renómbralo a: .env.local
```

### ✏️ Editar .env.local

```
Abre .env.local y rellena con tus credenciales:

┌─────────────────────────────────────────┐
│ .env.local                              │
│                                         │
│ VITE_FIREBASE_API_KEY=AIzaSyDxxxxxxx   │
│ ↑ Pega aquí el apiKey                  │
│                                         │
│ VITE_FIREBASE_AUTH_DOMAIN=mi-iglesia...│
│ ↑ Pega aquí el authDomain              │
│                                         │
│ VITE_FIREBASE_PROJECT_ID=mi-iglesia    │
│ ↑ Pega aquí el projectId               │
│                                         │
│ VITE_FIREBASE_STORAGE_BUCKET=mi-iglesia│
│ ↑ Pega aquí el storageBucket           │
│                                         │
│ VITE_FIREBASE_MESSAGING_SENDER_ID=1234 │
│ ↑ Pega aquí el messagingSenderId       │
│                                         │
│ VITE_FIREBASE_APP_ID=1:123:web:xyz     │
│ ↑ Pega aquí el appId                   │
│                                         │
│ VITE_APP_ID=default-app-id             │
│ ↑ Déjalo como está                     │
│                                         │
│ VITE_INITIAL_AUTH_TOKEN=                │
│ ↑ Déjalo vacío                         │
└─────────────────────────────────────────┘

Guarda el archivo: Ctrl+S (Windows/Linux) o Cmd+S (Mac)
```

---

## PASO 7️⃣: Configurar Reglas de Firestore

### 🖼️ Ir a Reglas
```
En Firestore Database, ve a la pestaña: [Reglas]

┌────────────────────────────────────────┐
│  Cloud Firestore                       │
│                                        │
│  [Datos] [Reglas] ◄── AQUÍ             │
│                                        │
│  Modo de seguridad: Prueba ⚠️          │
└────────────────────────────────────────┘
```

### 📝 Reemplazar Reglas

Borra todo y copia esto:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir lectura/escritura en artifacts
    match /artifacts/{appId}/users/{userId}/{document=**} {
      allow read, write: if request.auth != null;
    }
    
    // Denegar todo lo demás
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### ✅ Publicar Reglas

```
┌────────────────────────────────────────┐
│  Cambios no publicados                 │
│                                        │
│  [Publicar]  [Cancelar]               │
└────────────────────────────────────────┘
```

Haz clic en [Publicar]

```
Publicando... ⏳
↓
Reglas publicadas ✓
```

---

## PASO 8️⃣: Instalar Dependencias

### 💻 En Terminal

```bash
# Navega a la carpeta del proyecto
cd /Users/iglesiammmboston/Desarrollo/miembros-iglesia/iglesia-registry-app

# Instala las dependencias
npm install

# Espera a que termine (1-2 minutos)
# Verás: added XXX packages in XXms
```

---

## PASO 9️⃣: Iniciar la App

### 💻 En Terminal

```bash
# Inicia el servidor de desarrollo
npm run dev

# Verás algo como:
# VITE v7.2.4  ready in XXX ms
# ➜  Local:   http://localhost:5173/
# ➜  press h + enter to show help
```

### 🌐 Abrir en Navegador

```
Ve a: http://localhost:5173

┌────────────────────────────────────────┐
│  🙏 Gestión de Miembros de la Iglesia │
│                                        │
│  Selecciona tu Rol:                   │
│  ┌──────────────────────────────────┐  │
│  │ [Seleccionar Rol ▼]              │  │
│  └──────────────────────────────────┘  │
│                                        │
│  [Acceder como Rol]                   │
│                                        │
│  ℹ️ Info sobre roles...               │
└────────────────────────────────────────┘
```

---

## 🔟 PASO 10: Probar la App

### 📋 Checklist de Prueba

```
┌─ Selecciona "Administrador"
│
├─ Llena el formulario:
│  ├─ Nombre: "Juan Pérez"
│  ├─ Fecha Nacimiento: tu fecha
│  ├─ Documento: "1234567890"
│  ├─ Estado Civil: "Soltero(a)"
│  └─ Otros campos (opcionales)
│
├─ Haz clic en "✅ Registrar Persona"
│
├─ Debes ver: "✓ Registro creado con éxito"
│
├─ En la tabla verás tu registro:
│  └─ Nombre | Documento | ... | Acciones
│
└─ Ve a Firebase Console → Firestore Database
   └─ Verás la colección "artifacts" con tus datos ✓
```

---

## ✅ VERIFICACIÓN FINAL

Si ves esto, ¡TODO ESTÁ CONFIGURADO CORRECTAMENTE!

```
✓ Firebase Project creado
✓ Autenticación Anónima habilitada
✓ Firestore Database creada
✓ Credenciales copiadas a .env.local
✓ Reglas de Firestore publicadas
✓ npm install completado
✓ npm run dev funcionando
✓ App cargada en http://localhost:5173
✓ Puedes crear registros
✓ Registros aparecen en Firestore

🎉 ¡LISTO PARA USAR!
```

---

## 🆘 PROBLEMAS COMUNES

### ❌ Error: "Error inicializando Firebase"
```
SOLUCIÓN:
1. Verifica que .env.local existe
2. Cierra y abre de nuevo el navegador
3. Reinicia npm run dev: Ctrl+C, luego npm run dev
```

### ❌ Error: "Acceso denegado a Firestore"
```
SOLUCIÓN:
1. Ve a Firebase Console
2. Firestore Database → Reglas
3. Verifica que las reglas están PUBLICADAS
4. Modo debe ser: "Prueba" (para desarrollo)
```

### ❌ No ves los datos en Firestore
```
SOLUCIÓN:
1. Abre Firebase Console → Firestore Database → [Datos]
2. Expande "artifacts"
3. Busca tu colección de usuario
4. Si no ves nada, crea otro registro
5. Espera 5-10 segundos y recarga F5
```

### ❌ Puerto 5173 ya está en uso
```
SOLUCIÓN:
npm run dev -- --port 3000
(Usa puerto 3000 en lugar de 5173)
```

---

## 📞 PRÓXIMOS PASOS

1. ✅ Has completado la configuración
2. ➡️ Ahora prueba crear más registros
3. ➡️ Prueba editar y eliminar
4. ➡️ Cambia de roles (Creador, Visualizador)
5. ➡️ Personaliza los datos según tu iglesia

---

**¡Felicidades! Tu aplicación está lista. 🎉🙏**
