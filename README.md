# 🙏 Sistema de Gestión de Miembros de Iglesia

**Aplicación web profesional para gestionar miembros de iglesia con autenticación segura y sincronización en tiempo real con Firebase.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-green?logo=vercel)](https://iglesia-registry-app.vercel.app)
[![React](https://img.shields.io/badge/React-19.2.0-blue?logo=react)](https://react.dev)
[![Firebase](https://img.shields.io/badge/Firebase-12.6.0-yellow?logo=firebase)](https://firebase.google.com)
[![Status](https://img.shields.io/badge/Status-Production%20Ready-success)](#-checklist-pre-producción)

---

## ✨ Características Principales

### 🔐 Autenticación
- ✅ Email/Contraseña con Firebase Auth
- ✅ 3 roles predefinidos (Admin, Creador, Visualizador)
- ✅ Sesión persistente
- ✅ Botón "Cerrar sesión" con confirmación

### 📝 Gestión de Registros
- ✅ Crear/editar/eliminar miembros
- ✅ Filtrar por nombre o documento
- ✅ Ver miembros y visitantes
- ✅ Información de líderes y grupos
- ✅ Validación de datos

### 🔄 Base de Datos
- ✅ Firestore en tiempo real
- ✅ Sincronización automática
- ✅ Validación de datos
- ✅ Respaldos en la nube

### 🎨 Interfaz
- ✅ Responsive design
- ✅ Tailwind CSS
- ✅ Notificaciones en español
- ✅ Profesional y moderna

---

## 🚀 Inicio Rápido

### 1. Instalar
```bash
npm install
```

### 2. Configurar Firebase
```bash
cp .env.local.example .env.local
# Editar con tus credenciales
```

### 3. Iniciar
```bash
npm run dev
```

---

## 📚 Documentación

| Archivo | Descripción |
|---------|------------|
| **[DEPLOY_RAPIDO.md](./DEPLOY_RAPIDO.md)** | ⚡ Desplega en Vercel en 10 min |
| **[CONFIGURAR_FIREBASE.md](./CONFIGURAR_FIREBASE.md)** | 🔧 Configurar Firebase paso a paso |
| **[CREAR_USUARIOS_FIREBASE.md](./CREAR_USUARIOS_FIREBASE.md)** | 👥 Crear 3 usuarios |
| **[CAMBIOS_AUTENTICACION.md](./CAMBIOS_AUTENTICACION.md)** | 🔐 Detalles de implementación |
| **[PRODUCCION.md](./PRODUCCION.md)** | ✅ Checklist de producción |

---

## 🔑 Usuarios de Prueba

| Rol | Email | Contraseña |
|-----|-------|-----------|
| 👨‍💼 Admin | admin@iglesia.com | Admin123! |
| ✏️ Creador | creador@iglesia.com | Creator123! |
| 👁️ Visualizador | visualizador@iglesia.com | Viewer123! |

---

## 📦 Scripts

```bash
npm run dev      # Desarrollo
npm run lint     # Verificar errores
npm run build    # Build producción
npm run preview  # Previsualizar
```

---

## 💻 Tecnologías

- React 19.2.0
- Firebase 12.6.0
- Vite 7.2.4
- Tailwind CSS 3.4.18

---

## ✅ Checklist Pre-Producción

- [x] Código sin errores (0 linting errors)
- [x] Build exitoso
- [x] Autenticación implementada
- [x] Firestore sincronizado
- [x] Datos guardándose
- [x] Sesión persistente
- [x] Documentación completa
- [ ] Desplegar en Vercel (ver DEPLOY_RAPIDO.md)

---

## 🌐 Deployment

Ver: **[DEPLOY_RAPIDO.md](./DEPLOY_RAPIDO.md)** para desplegar en Vercel

---

## 📞 Contacto

¿Preguntas? Revisa la documentación incluida.

---

**Status**: ✅ Production Ready | Version: 1.0.0 | Updated: Nov 2025

