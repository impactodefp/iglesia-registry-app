import React, { useState } from 'react';
import { loginWithEmail, DEFAULT_USERS } from '../utils/authService';
import { useAuth } from '../context/useAuth';
import { Input, Button } from './FormComponents';
import { Card, Toast } from './UIComponents';

export const LoginForm = ({ onLoginSuccess }) => {
  const { loginUser } = useAuth();
  const [selectedRole, setSelectedRole] = useState('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">🙏 Iglesia MMM Boston Medellín</h1>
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
