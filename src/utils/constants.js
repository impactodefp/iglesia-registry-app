// Definiciones de roles y permisos
export const ROLES = {
  ADMIN: 'Administrador',
  CREATOR: 'Creador',
  VIEWER: 'Visualizador',
};

export const PERMISSIONS = {
  [ROLES.ADMIN]: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canViewFullDetails: true,
  },
  [ROLES.CREATOR]: {
    canCreate: true,
    canEdit: true,
    canDelete: false,
    canViewFullDetails: true,
  },
  [ROLES.VIEWER]: {
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canViewFullDetails: false,
  },
};

// Tipos de documentos
export const TIPOS_DOCUMENTOS = [
  'Cédula de Ciudadanía',
  'Tarjeta de Identidad',
  'Cédula de Extranjería',
  'Pasaporte',
  'Registro Civil',
];

// Estados civiles
export const ESTADOS_CIVIL = [
  'Soltero(a)',
  'Casado(a)',
  'Viudo(a)',
  'Divorciado(a)',
  'Unión Libre',
];

// Grupos de participación
export const GRUPOS = [
  'Comunicaciones',
  'Ujieres',
  'Alabanza',
  'Actividades',
  'Evangelismo',
  'Visitación',
  'Ayuno',
  'Escuela Dominical',
];

// Formulario inicial
export const initialMemberForm = {
  nombreCompleto: '',
  tipoDocumento: TIPOS_DOCUMENTOS[0],
  numeroDocumento: '',
  fechaNacimiento: '',
  estadoCivil: ESTADOS_CIVIL[0],
  estadoIglesia: 'Miembro',
  plenaComunion: false,
  bautizadoEspiritu: false,
  gruposParticipacion: [],
  esLider: false,
  grupoLiderado: '',
  anoBautismo: '',
  direccion: '',
  barrio: '',
  telefonoCelular: '',
};
