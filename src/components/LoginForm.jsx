import React, { useState } from 'react';
import { loginWithEmail, DEFAULT_USERS } from '../utils/authService';
import { useAuth } from '../context/useAuth';
import { Input, Button } from './FormComponents';
import { Card, Toast } from './UIComponents';

export const LoginForm = ({ onLoginSuccess }) => {
  const { loginUser } = useAuth();
  const [selectedRole, setSelectedRole] = useState('admin');
  const [email, setEmail] = useState(DEFAULT_USERS.admin.email);
  const [password, setPassword] = useState(DEFAULT_USERS.admin.password);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [notification, setNotification] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      setNotification({ type: 'error', message: 'Por favor completa todos los campos' });
      return;
    }

    setLoading(true);
    const result = await loginWithEmail(email, password);
    
    if (result.success) {
      loginUser(result.user, DEFAULT_USERS[selectedRole]?.role || 'Visualizador');
      setNotification({ type: 'success', message: result.message });
      setTimeout(() => onLoginSuccess?.(), 500);
    } else {
      setNotification({ type: 'error', message: result.message });
    }
    
    setLoading(false);
  };

  const handleQuickLogin = (roleKey) => {
    const user = DEFAULT_USERS[roleKey];
    setSelectedRole(roleKey);
    setEmail(user.email);
    setPassword(user.password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">🙏 Iglesia</h1>
          <p className="text-gray-600">Sistema de Gestión de Miembros</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              📧 Email
            </label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              disabled={loading}
            />
          </div>

          {/* Contraseña */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              🔒 Contraseña
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={loading}
                className="w-full p-3 border rounded-lg focus:ring-2 border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-600 hover:text-gray-800"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          {/* Rol */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              👤 Rol
            </label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              disabled={loading}
              className="w-full p-3 border rounded-lg focus:ring-2 border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="admin">👨‍💼 Administrador</option>
              <option value="creator">✏️ Creador</option>
              <option value="viewer">👁️ Visualizador</option>
            </select>
          </div>

          {/* Botón Login */}
          <Button
            type="submit"
            disabled={loading}
            variant="primary"
            className="w-full"
          >
            {loading ? '⏳ Iniciando sesión...' : '🔐 Iniciar Sesión'}
          </Button>
        </form>

        {/* Acceso Rápido */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center mb-3 font-medium">Acceso Rápido (Demo):</p>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleQuickLogin('admin')}
              disabled={loading}
              className="p-2 text-xs font-semibold bg-red-50 hover:bg-red-100 text-red-700 rounded border border-red-200 transition disabled:opacity-50"
            >
              👨‍💼 Admin
            </button>
            <button
              onClick={() => handleQuickLogin('creator')}
              disabled={loading}
              className="p-2 text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 rounded border border-blue-200 transition disabled:opacity-50"
            >
              ✏️ Creador
            </button>
            <button
              onClick={() => handleQuickLogin('viewer')}
              disabled={loading}
              className="p-2 text-xs font-semibold bg-green-50 hover:bg-green-100 text-green-700 rounded border border-green-200 transition disabled:opacity-50"
            >
              👁️ Visualizador
            </button>
          </div>
          <p className="text-xs text-gray-400 text-center mt-3">
            Haz clic para rellenar automáticamente
          </p>
        </div>

        {/* Credenciales por Rol */}
        <div className="mt-6 pt-6 border-t border-gray-200 bg-gray-50 rounded-lg p-4">
          <p className="text-xs font-bold text-gray-700 mb-3">📋 Credenciales de Prueba:</p>
          <div className="space-y-2 text-xs">
            <div>
              <p className="font-semibold text-red-700">👨‍💼 Administrador</p>
              <p className="text-gray-600">admin@iglesia.com</p>
              <p className="text-gray-600">Admin123!</p>
            </div>
            <div>
              <p className="font-semibold text-blue-700">✏️ Creador</p>
              <p className="text-gray-600">creador@iglesia.com</p>
              <p className="text-gray-600">Creator123!</p>
            </div>
            <div>
              <p className="font-semibold text-green-700">👁️ Visualizador</p>
              <p className="text-gray-600">visualizador@iglesia.com</p>
              <p className="text-gray-600">Viewer123!</p>
            </div>
          </div>
        </div>

        {/* Notificaciones */}
        {notification && (
          <div className="mt-4">
            <Toast
              type={notification.type}
              message={notification.message}
              onClose={() => setNotification(null)}
            />
          </div>
        )}
      </Card>
    </div>
  );
};
