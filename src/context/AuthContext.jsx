import React, { useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../utils/firebase';
import { PERMISSIONS } from '../utils/constants';
import { AuthContext } from './AuthContextProvider';

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(localStorage.getItem('userRole') || 'Visualizador');
  const [permissions, setPermissions] = useState(PERMISSIONS[localStorage.getItem('userRole') || 'Visualizador']);
  const [loading, setLoading] = useState(true);

  // Monitorear cambios en autenticación
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      
      // Si hay usuario, obtener su rol del localStorage
      if (currentUser) {
        const storedRole = localStorage.getItem('userRole');
        if (storedRole && PERMISSIONS[storedRole]) {
          setRole(storedRole);
          setPermissions(PERMISSIONS[storedRole]);
        }
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Actualizar rol
  const updateRole = useCallback((selectedRole) => {
    if (PERMISSIONS[selectedRole]) {
      setRole(selectedRole);
      setPermissions(PERMISSIONS[selectedRole]);
      localStorage.setItem('userRole', selectedRole);
    }
  }, []);

  // Login de usuario (después de autenticarse con Firebase)
  const loginUser = useCallback((authUser, selectedRole) => {
    setUser(authUser);
    updateRole(selectedRole);
    localStorage.setItem('userEmail', authUser.email);
  }, [updateRole]);

  const value = {
    user,
    role,
    permissions,
    loading,
    updateRole,
    loginUser,
    setUserRole: updateRole, // Para compatibilidad
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export { AuthProvider };

