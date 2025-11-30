// Validaciones de datos
export const validateMemberData = (data) => {
  const errors = {};

  if (!data.nombreCompleto?.trim()) {
    errors.nombreCompleto = 'El nombre completo es requerido';
  }

  if (!data.numeroDocumento?.trim()) {
    errors.numeroDocumento = 'El número de documento es requerido';
  } else if (!/^\d+$/.test(data.numeroDocumento.trim())) {
    errors.numeroDocumento = 'El número de documento debe contener solo dígitos';
  }

  if (!data.fechaNacimiento) {
    errors.fechaNacimiento = 'La fecha de nacimiento es requerida';
  } else {
    const birthDate = new Date(data.fechaNacimiento);
    const today = new Date();
    if (birthDate > today) {
      errors.fechaNacimiento = 'La fecha de nacimiento no puede ser futura';
    }
  }

  if (data.estadoIglesia === 'Miembro' && data.esLider && !data.grupoLiderado) {
    errors.grupoLiderado = 'Debe seleccionar el grupo que lidera';
  }

  if (data.anoBautismo && !/^\d{4}$/.test(data.anoBautismo)) {
    errors.anoBautismo = 'El año debe ser un número válido (YYYY)';
  }

  if (data.telefonoCelular && !/^[\d\s+()\\-]+$/.test(data.telefonoCelular)) {
    errors.telefonoCelular = 'Formato de teléfono inválido';
  }

  return errors;
};

// Formatear datos para Firestore
export const formatMemberForFirestore = (data) => {
  return {
    ...data,
    numeroDocumento: data.numeroDocumento.trim(),
    nombreCompleto: data.nombreCompleto.trim(),
    anoBautismo: data.anoBautismo ? parseInt(data.anoBautismo) : null,
  };
};

// Sanitizar entrada de usuario
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input.trim().replace(/[<>]/g, '');
};
