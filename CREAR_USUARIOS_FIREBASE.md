# 👥 Crear Usuarios en Firebase para Autenticación

## 🎯 Objetivo
Crear 3 usuarios en Firebase Authentication para que cada rol pueda iniciar sesión con email y contraseña.

---

## 📋 Datos de los Usuarios a Crear

| Rol | Email | Contraseña | Permisos |
|-----|-------|-----------|----------|
| **Administrador** | `admin@iglesia.com` | `Admin123!` | ✅ Ver, crear, editar, eliminar |
| **Creador** | `creador@iglesia.com` | `Creator123!` | ✅ Ver, crear, editar |
| **Visualizador** | `visualizador@iglesia.com` | `Viewer123!` | ✅ Solo ver (datos parciales) |

---

## 🔧 Paso 1: Habilitar Email/Contraseña en Firebase

### En Firebase Console:

1. **Ve a Autenticación**
   - Abre [https://console.firebase.google.com](https://console.firebase.google.com)
   - Selecciona tu proyecto "iglesia-registry"
   - Click en **Autenticación** (Authentication)

2. **Configura el Método de Acceso**
   - Ve a la pestaña **"Método de acceso"** (Sign-in method)
   - Busca **"Email/Contraseña"**
   - Si no está habilitado, haz clic en el lápiz (edit)
   - Activa el toggle **"Habilitar"** (Enable)
   - Click en **"Guardar"** (Save)

---

## 👤 Paso 2: Crear los 3 Usuarios

### Crear Usuario 1: Administrador

1. En la pestaña **"Usuarios"** (Users), haz clic en **"+ Crear usuario"** (Add user)

2. Completa los campos:
   - **Email**: `admin@iglesia.com`
   - **Contraseña**: `Admin123!`

3. Haz clic en **"Crear usuario"** (Create user)

4. ✅ Verás que aparece en la lista

---

### Crear Usuario 2: Creador

1. Haz clic de nuevo en **"+ Crear usuario"** (Add user)

2. Completa los campos:
   - **Email**: `creador@iglesia.com`
   - **Contraseña**: `Creator123!`

3. Haz clic en **"Crear usuario"** (Create user)

4. ✅ Verás que aparece en la lista

---

### Crear Usuario 3: Visualizador

1. Haz clic de nuevo en **"+ Crear usuario"** (Add user)

2. Completa los campos:
   - **Email**: `visualizador@iglesia.com`
   - **Contraseña**: `Viewer123!`

3. Haz clic en **"Crear usuario"** (Create user)

4. ✅ Verás que aparece en la lista

---

## ✅ Verificación

Cuando termines, deberías ver en la pestaña **"Usuarios"** algo así:

```
📧 admin@iglesia.com
📧 creador@iglesia.com
📧 visualizador@iglesia.com
```

---

## 🚀 Paso 3: Probar en la Aplicación

### Iniciar la App

1. En la terminal, ejecuta:
   ```bash
   npm run dev
   ```

2. Abre en tu navegador: `http://localhost:5173`

### Probar Login

1. **Forma Manual**: Ingresa el email y contraseña manualmente
   - Ejemplo: `admin@iglesia.com` / `Admin123!`

2. **Forma Rápida (Demo)**: Haz clic en los botones de acceso rápido
   - Botones: **Admin** | **Creador** | **Visualizador**
   - Se rellenan automáticamente los datos

3. Haz clic en **"🔐 Iniciar Sesión"**

4. ✅ Si todo está correcto, entrarás a la app

---

## 🔒 Cambiar de Rol/Usuario

### Para Cerrar Sesión

1. Mira el **Header** (encabezado) superior
2. Verás tu email y rol actual
3. Haz clic en el botón **"🚪 Cerrar Sesión"**
4. Confirma que quieres cerrar sesión
5. Volverás a la pantalla de login

### Para Cambiar de Usuario

1. Cierra la sesión actual
2. Ingresa con otro usuario:
   - `creador@iglesia.com` / `Creator123!`
   - O `visualizador@iglesia.com` / `Viewer123!`

3. Observa cómo cambian los permisos:
   - **Administrador**: Ve todas las opciones
   - **Creador**: Ve formulario y puede crear registros
   - **Visualizador**: Solo ve tablas (sin poder editar)

---

## 🎨 Pantalla de Login

La pantalla de login muestra:

1. **Campos de Email y Contraseña** (con opción de mostrar/ocultar)
2. **Selector de Rol** (para elegir qué rol asignar)
3. **Botones de Acceso Rápido**:
   - 👨‍💼 Admin
   - ✏️ Creador
   - 👁️ Visualizador
4. **Tabla con Credenciales** (para referencia)

---

## 🔑 Botón de Cerrar Sesión en Header

```
┌─────────────────────────────────────────────────────────┐
│ 🙏 Gestión de Miembros  |  admin@iglesia.com  |  🚪     │
│ Sistema integrado        |  👨‍💼 Administrador   |          │
└─────────────────────────────────────────────────────────┘
```

El botón 🚪 siempre está disponible en la esquina superior derecha.

---

## 🔄 Sesión Persistente

**Importante**: La sesión se mantiene después de cerrar el navegador. Para cerrar sesión completamente:

1. Haz clic en **"🚪 Cerrar Sesión"** en el header
2. Confirma la acción
3. Se borrará la sesión y volverás al login

---

## ❌ Solución de Problemas

### Problema 1: "Error de autenticación"
**Causa**: Los usuarios no existen en Firebase
**Solución**: Verifica que creaste los 3 usuarios en Firebase Console

### Problema 2: "Contraseña incorrecta"
**Causa**: La contraseña no coincide con la registrada
**Solución**: Verifica que escribiste correctamente, recordar que es sensible a mayúsculas/minúsculas

### Problema 3: "Usuario no encontrado"
**Causa**: El email no existe en Firebase
**Solución**: Usa uno de los 3 emails creados exactamente

### Problema 4: "Error de persistencia"
**Causa**: localStorage bloqueado en el navegador
**Solución**: Activa localStorage en la configuración del navegador

---

## 📌 Resumen Rápido

✅ **Habilitar Email/Contraseña** en Firebase Authentication
✅ **Crear 3 usuarios**:
   - admin@iglesia.com / Admin123!
   - creador@iglesia.com / Creator123!
   - visualizador@iglesia.com / Viewer123!
✅ **Probar en la app**
✅ **Usar botón de Cerrar Sesión** en el header

---

## 🎉 Listo

¡Ya puedes usar autenticación con email/contraseña en tu app!

Cada usuario verá diferentes funcionalidades según su rol.
