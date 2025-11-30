import React from 'react';
import { Input, Select, Checkbox, Button } from './FormComponents';
import { Card } from './UIComponents';
import { TIPOS_DOCUMENTOS, ESTADOS_CIVIL, GRUPOS, initialMemberForm, ROLES } from '../utils/constants';

export const FormularioMiembro = React.memo(({
  formData,
  handleChange,
  handleGroupChange,
  handleSubmit,
  isEditing,
  setIsEditing,
  setFormData,
  isSubmitting,
  errors,
  permissions,
  userId,
}) => {
  const isDisabled = !permissions || (isEditing ? !permissions.canEdit : !permissions.canCreate);

  if (!permissions?.canCreate && !isEditing) {
    return (
      <Card className="bg-yellow-50 border-l-4 border-yellow-500">
        <h2 className="text-xl font-bold text-yellow-800 mb-2">⚠️ Acceso Restringido</h2>
        <p className="text-yellow-700">
          Tu rol actual ({ROLES.VIEWER}) no tiene permiso para crear nuevos registros.
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2 text-indigo-700">
          {isEditing ? '✏️ Editar' : '➕ Nuevo'} Registro
        </h2>
        <p className="text-xs text-gray-500">
          Rol: {localStorage.getItem(`userRole_${userId}`)} • ID: {userId}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Sección Principal */}
        <div className="border-b pb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Información Personal</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              name="nombreCompleto"
              label="Nombre Completo"
              value={formData.nombreCompleto}
              onChange={handleChange}
              required
              disabled={isDisabled}
              error={errors.nombreCompleto}
            />
            <Input
              name="fechaNacimiento"
              label="Fecha de Nacimiento"
              type="date"
              value={formData.fechaNacimiento}
              onChange={handleChange}
              required
              disabled={isDisabled}
              error={errors.fechaNacimiento}
            />
            <Select
              name="tipoDocumento"
              label="Tipo de Documento"
              value={formData.tipoDocumento}
              options={TIPOS_DOCUMENTOS}
              onChange={handleChange}
              disabled={isDisabled}
            />
            <Input
              name="numeroDocumento"
              label="Número de Documento"
              value={formData.numeroDocumento}
              onChange={handleChange}
              required
              disabled={isDisabled}
              error={errors.numeroDocumento}
            />
            <Select
              name="estadoCivil"
              label="Estado Civil"
              value={formData.estadoCivil}
              options={ESTADOS_CIVIL}
              onChange={handleChange}
              disabled={isDisabled}
            />
          </div>
        </div>

        {/* Estado en la Iglesia */}
        <div className="border-b pb-6">
          <Select
            name="estadoIglesia"
            label="Estado en la Iglesia"
            value={formData.estadoIglesia}
            options={['Miembro', 'Visitante']}
            onChange={handleChange}
            required
            disabled={isDisabled}
          />
        </div>

        {/* Información de Miembro */}
        {formData.estadoIglesia === 'Miembro' && (
          <div className="p-4 border border-indigo-200 rounded-lg bg-indigo-50 space-y-4">
            <h3 className="text-lg font-semibold text-indigo-700">👥 Estado de Miembro</h3>

            <div className="space-y-3">
              <Checkbox
                name="esLider"
                label="¿Es Líder?"
                value="true"
                checked={formData.esLider}
                onChange={handleChange}
                disabled={isDisabled}
              />

              {formData.esLider && (
                <Select
                  name="grupoLiderado"
                  label="Grupo que Lidera"
                  value={formData.grupoLiderado}
                  options={['', ...GRUPOS]}
                  onChange={handleChange}
                  required
                  disabled={isDisabled}
                  error={errors.grupoLiderado}
                />
              )}
            </div>

            <div className="space-y-3 pt-3 border-t">
              <Checkbox
                name="plenaComunion"
                label="En Plena Comunión"
                value="true"
                checked={formData.plenaComunion}
                onChange={handleChange}
                disabled={isDisabled}
              />
              <Checkbox
                name="bautizadoEspiritu"
                label="Bautizado en el Espíritu Santo"
                value="true"
                checked={formData.bautizadoEspiritu}
                onChange={handleChange}
                disabled={isDisabled}
              />
              <Input
                name="anoBautismo"
                label="Año de Bautismo (Opcional)"
                type="number"
                placeholder="Ej: 2020"
                value={formData.anoBautismo}
                onChange={handleChange}
                disabled={isDisabled}
                error={errors.anoBautismo}
              />
            </div>
          </div>
        )}

        {/* Grupos de Participación */}
        {formData.estadoIglesia === 'Miembro' && (
          <div className="p-4 border border-blue-200 rounded-lg bg-blue-50">
            <h3 className="text-lg font-semibold text-blue-700 mb-4">📚 Grupos de Participación</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {GRUPOS.map(grupo => (
                <Checkbox
                  key={grupo}
                  name="grupo"
                  label={grupo}
                  value={grupo}
                  checked={formData.gruposParticipacion.includes(grupo)}
                  onChange={handleGroupChange}
                  disabled={isDisabled}
                />
              ))}
            </div>
          </div>
        )}

        {/* Información de Contacto */}
        <div className="border-b pb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">📍 Ubicación y Contacto</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              name="direccion"
              label="Dirección (Opcional)"
              value={formData.direccion}
              onChange={handleChange}
              disabled={isDisabled}
            />
            <Input
              name="barrio"
              label="Barrio (Opcional)"
              value={formData.barrio}
              onChange={handleChange}
              disabled={isDisabled}
            />
            <Input
              name="telefonoCelular"
              label="Teléfono Celular (Opcional)"
              type="tel"
              value={formData.telefonoCelular}
              onChange={handleChange}
              disabled={isDisabled}
              error={errors.telefonoCelular}
            />
          </div>
        </div>

        {/* Botones */}
        <div className="flex gap-4">
          <Button
            type="submit"
            disabled={isDisabled || isSubmitting}
            isLoading={isSubmitting}
            className="flex-1"
          >
            {isEditing ? '💾 Guardar Cambios' : '✅ Registrar Persona'}
          </Button>
          {isEditing && (
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setIsEditing(false);
                setFormData(initialMemberForm);
              }}
            >
              ❌ Cancelar
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
});

FormularioMiembro.displayName = 'FormularioMiembro';
