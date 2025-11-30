import React, { useState } from 'react';
import { Select, Button } from './FormComponents';
import { Toast } from './UIComponents';
import { ROLES } from '../utils/constants';

export const RoleGate = ({ onRoleSelected, userId }) => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [notification, setNotification] = useState(null);

  const handleRoleSelection = () => {
    if (!selectedRole) {
      setNotification({ message: 'Por favor selecciona un rol', type: 'warning' });
      return;
    }

    localStorage.setItem(`userRole_${userId}`, selectedRole);
    onRoleSelected(selectedRole);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 p-8">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md text-center">
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold text-indigo-700 mb-2">🙏 Gestión de Miembros</h1>
          <p className="text-gray-500">Sistema de Registro de la Iglesia</p>
        </div>

        <hr className="my-6" />

        <h2 className="text-xl font-bold text-gray-800 mb-4">Selecciona tu Rol</h2>
        <p className="text-gray-600 mb-6 text-sm">
          Elige el nivel de acceso que corresponde a tu función:
        </p>

        <Select
          label="Rol de Usuario"
          name="roleSelector"
          value={selectedRole || ''}
          options={['', ...Object.values(ROLES)]}
          onChange={(e) => setSelectedRole(e.target.value)}
          required
        />

        <div className="mt-6">
          <Button
            onClick={handleRoleSelection}
            disabled={!selectedRole}
            className="w-full"
          >
            Acceder como {selectedRole || 'Usuario'}
          </Button>
        </div>

        <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-500 text-sm text-left">
          <p className="font-semibold text-blue-900 mb-2">ℹ️ Información:</p>
          <ul className="text-blue-800 text-xs space-y-1">
            <li>• <strong>Administrador:</strong> Acceso total (crear, editar, eliminar)</li>
            <li>• <strong>Creador:</strong> Crear y editar registros</li>
            <li>• <strong>Visualizador:</strong> Solo lectura</li>
          </ul>
        </div>

        <p className="text-gray-400 text-xs mt-6">
          Usuario ID: {userId}
        </p>
      </div>

      {notification && (
        <Toast
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
};
