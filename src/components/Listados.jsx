import React from 'react';
import { Th, Td, LeaderBadge, StatusBadge, TabButton } from './UIComponents';
import { Button, Input } from './FormComponents';
import { ROLES } from '../utils/constants';

const ActionButton = ({ onClick, children, variant = 'primary', disabled = false }) => (
  <Button
    onClick={onClick}
    variant={variant}
    disabled={disabled}
    className="text-xs px-2 py-1"
  >
    {children}
  </Button>
);

export const ListadoRegistros = ({
  list,
  title,
  showStatus,
  rolePermissions,
  filterText,
  setFilterText,
  onEdit,
  onDelete,
}) => {
  const isViewer = rolePermissions.role === ROLES.VIEWER;

  const displayList = list.map(member => {
    if (isViewer && member.estadoIglesia === 'Miembro') {
      return {
        id: member.id,
        nombreCompleto: member.nombreCompleto,
        estadoIglesia: member.estadoIglesia,
        gruposParticipacion: member.gruposParticipacion,
        esLider: member.esLider,
        numeroDocumento: '***',
        fechaNacimiento: '***',
      };
    }
    return member;
  });

  return (
    <div className="mt-8">
      <div className="mb-6">
        <h2 className="text-3xl font-extrabold text-gray-800 border-b pb-2 mb-4">
          {title} <span className="text-indigo-600">({list.length})</span>
        </h2>

        {rolePermissions.canViewFullDetails && (
          <Input
            name="filter"
            label="Buscar por Nombre o Documento"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Escriba aquí para filtrar..."
          />
        )}
      </div>

      <div className="overflow-x-auto shadow-xl rounded-2xl">
        <table className="min-w-full bg-white divide-y divide-gray-200">
          <thead className="bg-indigo-50">
            <tr>
              <Th>Nombre</Th>
              {!isViewer && <Th>Documento</Th>}
              {!isViewer && <Th>Nacimiento</Th>}
              <Th>Líder</Th>
              <Th>Grupos</Th>
              {showStatus && <Th>Estado</Th>}
              {!isViewer && <Th>Acciones</Th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {displayList.length > 0 ? (
              displayList.map(member => (
                <tr key={member.id} className="hover:bg-gray-50 transition duration-150">
                  <Td className="font-medium text-gray-900">{member.nombreCompleto}</Td>
                  {!isViewer && <Td>{member.numeroDocumento}</Td>}
                  {!isViewer && <Td>{member.fechaNacimiento}</Td>}
                  <Td>
                    <LeaderBadge isLeader={member.esLider} />
                  </Td>
                  <Td className="max-w-xs truncate">
                    {member.gruposParticipacion?.length > 0
                      ? member.gruposParticipacion.join(', ')
                      : 'Ninguno'}
                  </Td>
                  {showStatus && (
                    <Td>
                      <StatusBadge status={member.estadoIglesia} />
                    </Td>
                  )}
                  {!isViewer && (
                    <Td className="flex gap-2">
                      <ActionButton
                        onClick={() => onEdit(member)}
                        disabled={!rolePermissions.canEdit}
                      >
                        ✏️ Editar
                      </ActionButton>
                      <ActionButton
                        onClick={() =>
                          onDelete(member.id, member.nombreCompleto, member.estadoIglesia)
                        }
                        variant="danger"
                        disabled={!rolePermissions.canDelete}
                      >
                        🗑️ Eliminar
                      </ActionButton>
                    </Td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <Td
                  colSpan={isViewer ? 4 : 7}
                  className="text-center py-6 text-gray-500"
                >
                  No hay registros disponibles o no cumplen con el filtro.
                </Td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const ListaVisitantes = ({ list, filterText, setFilterText }) => {
  const visitationList = list.map(v => ({
    id: v.id,
    nombre: v.nombreCompleto,
    telefono: v.telefonoCelular || 'N/A',
    direccion: v.direccion || 'N/A',
    barrio: v.barrio || 'N/A',
  }));

  return (
    <div className="mt-8">
      <div className="mb-6">
        <h2 className="text-3xl font-extrabold text-gray-800 border-b pb-2 mb-4">
          Lista para el Grupo de Visitación{' '}
          <span className="text-green-600">({visitationList.length})</span>
        </h2>
        <p className="text-gray-600 text-sm">
          Esta vista contiene el Nombre, Teléfono, Dirección y Barrio de los visitantes
          (Visible para todos los roles).
        </p>

        <div className="mt-4">
          <Input
            name="filterVisitantes"
            label="Buscar visitante"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Nombre o teléfono..."
          />
        </div>
      </div>

      <div className="overflow-x-auto shadow-xl rounded-2xl">
        <table className="min-w-full bg-white divide-y divide-gray-200">
          <thead className="bg-green-50">
            <tr>
              <Th>Nombre del Visitante</Th>
              <Th>Teléfono Celular</Th>
              <Th>Dirección</Th>
              <Th>Barrio</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {visitationList.length > 0 ? (
              visitationList.map(v => (
                <tr key={v.id} className="hover:bg-gray-50 transition duration-150">
                  <Td className="font-medium text-gray-900">{v.nombre}</Td>
                  <Td>{v.telefono}</Td>
                  <Td>{v.direccion}</Td>
                  <Td>{v.barrio}</Td>
                </tr>
              ))
            ) : (
              <tr>
                <Td colSpan={4} className="text-center py-6 text-gray-500">
                  No hay visitantes registrados actualmente.
                </Td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
