# 🔥 Guía Completa: Configurar Firebase para la App

## Paso 1: Crear Proyecto en Firebase Console

### 1.1 Acceder a Firebase
1. Ve a [https://console.firebase.google.com](https://console.firebase.google.com)
2. Si no tienes cuenta Google, crea una
3. Haz clic en **"Crear un proyecto"** o **"Add project"**

### 1.2 Crear el Proyecto
1. Dale un nombre al proyecto (ej: "iglesia-registry")
2. Acepta los términos de Firebase
3. Selecciona tu país
4. Haz clic en **"Crear proyecto"**
5. Espera a que se cree (toma 1-2 minutos)

---

## Paso 2: Configurar Autenticación

### 2.1 Habilitar Sign-in Anónimo
1. En la consola de Firebase, ve a **Autenticación** (Authentication)
2. Haz clic en la pestaña **"Método de acceso"** (Sign-in method)
3. Busca **"Anónimo"** (Anonymous)
4. Haz clic en el ícono del lápiz (edit)
5. Activa el toggle **"Habilitar"** (Enable)
6. Haz clic en **"Guardar"** (Save)

### 2.2 Verificar
- Debe aparecer "Anónimo" con un estado "Habilitado" (Enabled)

---

## Paso 3: Crear Base de Datos Firestore

### 3.1 Crear Firestore Database
1. En la consola de Firebase, ve a **Firestore Database** (a veces aparece como Cloud Firestore)
2. Haz clic en **"Crear base de datos"** (Create database)

### 3.2 Configurar Base de Datos
1. Selecciona la región más cercana a ti:
   - Para Latinoamérica: **Selecciona una cercana** (ej: us-south1 o us-east1)
   - Para Colombia: `us-south1` es recomendado
2. Modo de seguridad: Selecciona **"Comenzar en modo de prueba"** (Start in test mode)
   - ⚠️ **NOTA**: En producción, cambia a modo de seguridad robusto
3. Haz clic en **"Crear"** (Create)

### 3.3 Esperar Inicialización
- La base de datos se creará en 1-2 minutos
- Verás una interfaz vacía (sin colecciones aún)

---

## Paso 4: Obtener Credenciales de Configuración

### 4.1 Acceder a las Credenciales
1. En la consola de Firebase, haz clic en ⚙️ **Configuración del Proyecto** (Project settings)
2. Ve a la pestaña **"General"**
3. Desplázate hacia abajo hasta encontrar **"Tus aplicaciones"** (Your apps)

### 4.2 Crear Aplicación Web
1. Haz clic en el ícono `</>` para crear una **aplicación web**
2. Dale un nombre (ej: "iglesia-registry-web")
3. Marca la opción **"También configurar Firebase Hosting"** (opcional)
4. Haz clic en **"Registrar aplicación"** (Register app)

### 4.3 Copiar Credenciales
Se abrirá una ventana con el código de inicialización. Busca el objeto `firebaseConfig`:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123..."
};
```

**Copia estos valores exactamente.**

---

## Paso 5: Configurar Variables de Entorno en la App

### 5.1 Crear Archivo `.env.local`
1. En tu editor de código, abre la carpeta del proyecto:
   ```
   /Users/iglesiammmboston/Desarrollo/miembros-iglesia/iglesia-registry-app/
   ```

2. Busca el archivo `.env.local.example`

3. Haz clic derecho y selecciona **"Duplicar"** o **"Copy"**

4. Renombra la copia a `.env.local` (sin `.example`)

### 5.2 Editar `.env.local`
Abre el archivo `.env.local` y completa con tus valores de Firebase:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=AIzaSyD... (copia de firebaseConfig.apiKey)
VITE_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com (copia de firebaseConfig.authDomain)
VITE_FIREBASE_PROJECT_ID=tu-proyecto (copia de firebaseConfig.projectId)
VITE_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com (copia de firebaseConfig.storageBucket)
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789 (copia de firebaseConfig.messagingSenderId)
VITE_FIREBASE_APP_ID=1:123456789:web:abc123... (copia de firebaseConfig.appId)

# App Configuration
VITE_APP_ID=default-app-id
VITE_INITIAL_AUTH_TOKEN=
```

### 5.3 Ejemplo Completo
Si tu firebaseConfig es:
```javascript
{
  apiKey: "AIzaSyDxxxxxxxxxxxxxxxxxxx",
  authDomain: "mi-iglesia.firebaseapp.com",
  projectId: "mi-iglesia",
  storageBucket: "mi-iglesia.appspot.com",
  messagingSenderId: "987654321",
  appId: "1:987654321:web:xyz789abc"
}
```

Tu `.env.local` debe ser:
```env
VITE_FIREBASE_API_KEY=AIzaSyDxxxxxxxxxxxxxxxxxxx
VITE_FIREBASE_AUTH_DOMAIN=mi-iglesia.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=mi-iglesia
VITE_FIREBASE_STORAGE_BUCKET=mi-iglesia.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=987654321
VITE_FIREBASE_APP_ID=1:987654321:web:xyz789abc
VITE_APP_ID=default-app-id
VITE_INITIAL_AUTH_TOKEN=
```

---

## Paso 6: Configurar Reglas de Firestore (Seguridad)

### 6.1 Acceder a Reglas
1. En Firestore Database, ve a la pestaña **"Reglas"** (Rules)

### 6.2 Reemplazar las Reglas
Reemplaza todo el contenido con esto:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir lectura/escritura en la estructura de artifacts
    match /artifacts/{appId}/users/{userId}/{document=**} {
      allow read, write: if request.auth != null;
    }
    
    // Fallback: denegar todo
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### 6.3 Guardar Reglas
Haz clic en **"Publicar"** (Publish)

---

## Paso 7: Instalar Dependencias

### 7.1 Instalar Dependencias del Proyecto
En la terminal, ve a la carpeta del proyecto y ejecuta:

```bash
cd /Users/iglesiammmboston/Desarrollo/miembros-iglesia/iglesia-registry-app
npm install
```

---

## Paso 8: Iniciar la Aplicación

### 8.1 Ejecutar en Desarrollo
En la terminal, ejecuta:

```bash
npm run dev
```

### 8.2 Abrir en el Navegador
- La consola mostrará algo como: `Local: http://localhost:5173`
- Abre esa URL en tu navegador

---

## Paso 9: Pruebas Iniciales

### 9.1 Seleccionar Rol
1. Verás una pantalla pidiendo que selecciones un rol
2. Selecciona **"Administrador"** (Admin)
3. Haz clic en **"Acceder"**

### 9.2 Crear Registro
1. Completa el formulario con datos de prueba:
   - Nombre: "Juan Pérez"
   - Fecha de Nacimiento: tu fecha de nacimiento
   - Número de Documento: "1234567890"
   - Estado Civil: "Soltero(a)"
   - Otros campos opcionales
2. Haz clic en **"Registrar Persona"**

### 9.3 Verificar en Firebase
1. Vuelve a la consola de Firebase
2. Ve a Firestore Database
3. Deberías ver una colección llamada `artifacts` con tus datos

---

## 🔧 Troubleshooting (Solución de Problemas)

### Problema 1: "Error inicializando Firebase"
**Solución**: Verifica que:
- El archivo `.env.local` existe
- Todos los valores están correctamente copiados
- No hay espacios extras al inicio o final

### Problema 2: "Acceso denegado a Firestore"
**Solución**: 
- Verifica que las Reglas de Firestore estén correctamente publicadas
- Asegúrate de estar usando autenticación anónima

### Problema 3: "VITE_* variables no se leen"
**Solución**:
- Reinicia el servidor: `npm run dev`
- Espera a que recargue completamente

### Problema 4: "No puedo crear registros"
**Solución**:
- Verifica que seleccionaste un rol
- Que el rol tenga permisos (Administrador o Creador)
- Que Firestore esté activa en Firebase

### Problema 5: "Puerto 5173 ya está en uso"
**Solución**:
Ejecuta en un puerto diferente:
```bash
npm run dev -- --port 3000
```

---

## ✅ Checklist de Configuración

- [ ] Creé proyecto en Firebase Console
- [ ] Habilité Autenticación Anónima
- [ ] Creé Base de Datos Firestore
- [ ] Obtuve las 6 credenciales (apiKey, authDomain, projectId, etc.)
- [ ] Creé archivo `.env.local`
- [ ] Copié todas las credenciales en `.env.local`
- [ ] Configuré las Reglas de Firestore
- [ ] Ejecuté `npm install`
- [ ] Ejecuté `npm run dev`
- [ ] Pude crear un registro y verlo en Firestore

---

## 🎯 Próximos Pasos

Una vez que todo esté funcionando:

1. **Crea más usuarios**: Prueba con los roles "Creador" y "Visualizador"
2. **Prueba las funciones**: Editar, eliminar, filtrar registros
3. **Personaliza datos**: Modifica nombres de grupos, tipos de documentos, etc.

---

## 📞 Contacto y Ayuda

Si tienes problemas:
1. Revisa la consola del navegador (F12 → Console tab)
2. Revisa los logs de Firebase Console
3. Verifica los valores en `.env.local`

**¡Éxito con tu aplicación de Gestión de Miembros! 🙏**
