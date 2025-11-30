import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from './firebase';

// Usuarios predeterminados por rol
export const DEFAULT_USERS = {
  admin: {
    email: 'admin@iglesia.com',
    password: 'Admin123!',
    role: 'Administrador',
    displayName: 'Administrador'
  },
  creator: {
    email: 'creador@iglesia.com',
    password: 'Creator123!',
    role: 'Creador',
    displayName: 'Creador de Registros'
  },
  viewer: {
    email: 'visualizador@iglesia.com',
    password: 'Viewer123!',
    role: 'Visualizador',
    displayName: 'Visualizador de Registros'
  }
};

// Login con email y contraseña
export const loginWithEmail = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return {
      success: true,
      user: userCredential.user,
      message: 'Sesión iniciada correctamente'
    };
  } catch (error) {
    return {
      success: false,
      message: getAuthErrorMessage(error.code),
      error: error.code
    };
  }
};

// Crear usuario (solo para administradores)
export const createUser = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return {
      success: true,
      user: userCredential.user,
      message: 'Usuario creado correctamente'
    };
  } catch (error) {
    return {
      success: false,
      message: getAuthErrorMessage(error.code),
      error: error.code
    };
  }
};

// Cerrar sesión
export const logout = async () => {
  try {
    await signOut(auth);
    return {
      success: true,
      message: 'Sesión cerrada correctamente'
    };
  } catch (error) {
    return {
      success: false,
      message: 'Error al cerrar sesión',
      error: error.code
    };
  }
};

// Obtener usuario actual
export const getCurrentUser = () => {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
};

// Mapear errores de Firebase a mensajes en español
const getAuthErrorMessage = (errorCode) => {
  const errorMessages = {
    'auth/invalid-email': 'El email no es válido',
    'auth/user-disabled': 'Esta cuenta ha sido deshabilitada',
    'auth/user-not-found': 'Usuario no encontrado',
    'auth/wrong-password': 'Contraseña incorrecta',
    'auth/email-already-in-use': 'El email ya está registrado',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres',
    'auth/operation-not-allowed': 'Operación no permitida',
    'auth/too-many-requests': 'Demasiados intentos fallidos. Intenta más tarde',
  };
  return errorMessages[errorCode] || 'Error de autenticación';
};
