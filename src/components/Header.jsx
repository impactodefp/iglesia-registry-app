import React, { useState } from 'react';
import { useAuth } from '../context/useAuth';
import { logout } from '../utils/authService';
import { Button } from './FormComponents';

export const Header = ({ title, subtitle }) => {
  const { user, role } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    const result = await logout();
    if (result.success) {
      localStorage.removeItem('userRole');
      localStorage.removeItem('userEmail');
      window.location.reload();
    }
    setLoading(false);
  };

  const getRoleEmoji = () => {
    switch(role) {
      case 'Administrador': return '👨‍💼';
      case 'Creador': return '✏️';
      case 'Visualizador': return '👁️';
      default: return '👤';
    }
  };

  return (
    <header className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">🙏 {title}</h1>
            {subtitle && <p className="text-indigo-100 mt-1">{subtitle}</p>}
          </div>
          
          <div className="flex items-center gap-6">
            {/* Info del usuario */}
            <div className="text-right">
              <p className="text-sm font-medium">{user?.email || 'No autenticado'}</p>
              <p className="text-xs text-indigo-100">
                {getRoleEmoji()} Rol: {role}
              </p>
            </div>

            {/* Botón Logout */}
            {user && (
              <div className="relative">
                {showLogoutConfirm && (
                  <div className="absolute right-0 top-full mt-2 bg-white text-gray-800 rounded-lg shadow-2xl p-4 w-56 z-50">
                    <p className="text-sm font-bold mb-4">⚠️ ¿Cerrar sesión?</p>
                    <p className="text-xs text-gray-600 mb-4">
                      Se perderá la sesión actual.
                    </p>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleLogout}
                        disabled={loading}
                        variant="danger"
                        className="flex-1 text-sm py-1"
                      >
                        {loading ? '...' : 'Sí, Cerrar'}
                      </Button>
                      <Button
                        onClick={() => setShowLogoutConfirm(false)}
                        disabled={loading}
                        variant="secondary"
                        className="flex-1 text-sm py-1"
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                )}
                
                <Button
                  onClick={() => setShowLogoutConfirm(!showLogoutConfirm)}
                  variant="danger"
                  disabled={loading}
                >
                  🚪 Cerrar Sesión
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
