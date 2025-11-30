import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  collection,
  query,
  onSnapshot,
  addDoc,
  setDoc,
  deleteDoc,
  doc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './utils/firebase';
import { useAuth } from './context/useAuth';
import { useNotification } from './hooks/index';
import { LoginForm } from './components/LoginForm';
import { Header } from './components/Header';
import { RoleGate } from './components/RoleGate';
import { FormularioMiembro } from './components/FormularioMiembro';
import { ListadoRegistros, ListaVisitantes } from './components/Listados';
import { TabButton, Toast, Spinner, Card } from './components/UIComponents';
import { Button } from './components/FormComponents';
import {
  ROLES,
  initialMemberForm,
  GRUPOS,
} from './utils/constants';
import { validateMemberData, formatMemberForFirestore } from './utils/validators';

const App = () => {
  const { user, role, permissions, loading, updateRole } = useAuth();
  const { notification, showNotification, hideNotification } = useNotification();

  const [members, setMembers] = useState([]);
  const [formData, setFormData] = useState(initialMemberForm);
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentTab, setCurrentTab] = useState('miembros');
  const [filterText, setFilterText] = useState('');
  const [filterVisitantesText, setFilterVisitantesText] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [dataLoading, setDataLoading] = useState(true);

  // Rutas de colecciones
  const membersCollectionPath = useMemo(
    () =>
      user ? `artifacts/${import.meta.env.VITE_APP_ID || 'default-app-id'}/users/${user.uid}/church_registry` : null,
    [user]
  );

  const visitorsCollectionPath = useMemo(
    () =>
      user ? `artifacts/${import.meta.env.VITE_APP_ID || 'default-app-id'}/users/${user.uid}/visitation_list` : null,
    [user]
  );

  // Listener para cargar miembros
  useEffect(() => {
    if (!user || !membersCollectionPath || !permissions) {
      setDataLoading(false);
      return;
    }

    try {
      const q = query(collection(db, membersCollectionPath));
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const memberList = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            gruposParticipacion: doc.data().gruposParticipacion || [],
          }));
          setMembers(memberList);
          setDataLoading(false);
        },
        (error) => {
          console.error('Error cargando miembros:', error);
          setDataLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (error) {
      console.error('Error cargando miembros:', error);
      setDataLoading(false);
    }
  }, [user, membersCollectionPath, permissions]);

  // Manejadores de formulario
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (name === 'esLider' && !checked) {
      setFormData(prev => ({ ...prev, grupoLiderado: '' }));
    }

    // Limpiar error del campo
    if (formErrors[name]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  }, [formErrors]);

  const handleGroupChange = useCallback((e) => {
    const { value, checked } = e.target;
    setFormData(prev => {
      const groups = prev.gruposParticipacion || [];
      if (checked) {
        return { ...prev, gruposParticipacion: [...groups, value] };
      } else {
        return { ...prev, gruposParticipacion: groups.filter(g => g !== value) };
      }
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar permisos
    if (!permissions || (!permissions.canCreate && !isEditing) || (isEditing && !permissions.canEdit)) {
      showNotification('No tienes permiso para realizar esta acción', 'error');
      return;
    }

    // Validar datos
    const errors = validateMemberData(formData);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      showNotification('Por favor corrige los errores en el formulario', 'error');
      return;
    }

    if (!user || !membersCollectionPath || !visitorsCollectionPath) {
      showNotification('Error: Usuario o base de datos no disponible', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const fullRecord = {
        ...formatMemberForFirestore(formData),
        timestamp: serverTimestamp(),
      };

      if (isEditing) {
        const docRef = doc(db, membersCollectionPath, formData.id);
        await updateDoc(docRef, fullRecord);

        if (formData.estadoIglesia === 'Visitante') {
          const visitorDocRef = doc(db, visitorsCollectionPath, formData.id);
          await setDoc(
            visitorDocRef,
            {
              id: formData.id,
              nombre: formData.nombreCompleto,
              telefono: formData.telefonoCelular,
              direccion: formData.direccion,
              barrio: formData.barrio,
              timestamp: serverTimestamp(),
            },
            { merge: true }
          );
        } else {
          const visitorDocRef = doc(db, visitorsCollectionPath, formData.id);
          await deleteDoc(visitorDocRef).catch(() => {});
        }

        showNotification(
          `Registro de ${formData.nombreCompleto} actualizado con éxito`,
          'success'
        );
        setIsEditing(false);
      } else {
        const newDocRef = await addDoc(collection(db, membersCollectionPath), fullRecord);
        const newId = newDocRef.id;

        if (formData.estadoIglesia === 'Visitante') {
          const visitorDocRef = doc(db, visitorsCollectionPath, newId);
          await setDoc(visitorDocRef, {
            id: newId,
            nombre: formData.nombreCompleto,
            telefono: formData.telefonoCelular,
            direccion: formData.direccion,
            barrio: formData.barrio,
            timestamp: serverTimestamp(),
          });
        }

        showNotification(
          `Registro de ${formData.nombreCompleto} creado con éxito`,
          'success'
        );
      }

      setFormData(initialMemberForm);
      setFormErrors({});
    } catch (error) {
      console.error('Error al guardar:', error);
      showNotification('Error al guardar los datos. Intenta de nuevo.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (member) => {
    if (!permissions?.canEdit) {
      showNotification('No tienes permiso para editar registros', 'error');
      return;
    }
    setFormData(member);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (memberId, nombreCompleto, estadoIglesia) => {
    if (!permissions?.canDelete) {
      showNotification('No tienes permiso para eliminar registros', 'error');
      return;
    }

    const isConfirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar a ${nombreCompleto}? Esta acción es irreversible.`
    );
    if (!isConfirmed) return;

    if (!membersCollectionPath || !visitorsCollectionPath) {
      showNotification('Error: base de datos no disponible', 'error');
      return;
    }

    try {
      await deleteDoc(doc(db, membersCollectionPath, memberId));

      if (estadoIglesia === 'Visitante') {
        await deleteDoc(doc(db, visitorsCollectionPath, memberId)).catch(() => {});
      }

      showNotification(`Registro de ${nombreCompleto} eliminado con éxito`, 'success');

      if (isEditing && formData.id === memberId) {
        setFormData(initialMemberForm);
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Error al eliminar:', error);
      showNotification('Error al eliminar el registro', 'error');
    }
  };

  // Filtrado
  const filteredMembers = useMemo(() =>
    members.filter(
      m =>
        m.nombreCompleto.toLowerCase().includes(filterText.toLowerCase()) ||
        (m.numeroDocumento?.toLowerCase().includes(filterText.toLowerCase()) || false)
    ),
    [members, filterText]
  );

  const membersOnly = useMemo(() =>
    filteredMembers.filter(m => m.estadoIglesia === 'Miembro'),
    [filteredMembers]
  );

  const visitorsOnly = useMemo(
    () =>
      filteredMembers.filter(m => m.estadoIglesia === 'Visitante').filter(
        v =>
          v.nombreCompleto.toLowerCase().includes(filterVisitantesText.toLowerCase()) ||
          (v.telefonoCelular?.toLowerCase().includes(filterVisitantesText.toLowerCase()) || false)
      ),
    [filteredMembers, filterVisitantesText]
  );

  // Renderizado
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <Spinner />
          <p className="mt-4 text-xl text-indigo-600">Cargando aplicación...</p>
        </div>
      </div>
    );
  }

  // Si no hay usuario autenticado, mostrar login
  if (!user) {
    return <LoginForm onLoginSuccess={() => window.location.reload()} />;
  }

  if (!role || !permissions) {
    return <RoleGate onRoleSelected={updateRole} userId={user?.uid} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        title="Gestión de Miembros"
        subtitle="Sistema integrado de la iglesia"
      />
      <div className="p-4 sm:p-8 font-sans">
        {/* Formulario */}
        {(permissions.canCreate || isEditing) && (
          <div className="mb-8">
            <FormularioMiembro
              formData={formData}
              handleChange={handleChange}
              handleGroupChange={handleGroupChange}
              handleSubmit={handleSubmit}
              isEditing={isEditing}
              setIsEditing={setIsEditing}
              setFormData={setFormData}
              isSubmitting={isSubmitting}
              errors={formErrors}
              permissions={permissions}
              userId={user?.uid}
            />
          </div>
        )}

        {!permissions.canCreate && !isEditing && (
          <Card className="bg-blue-50 border-l-4 border-blue-500 mb-8">
            <p className="text-blue-700">
              Tu rol ({role}) tiene acceso solo de visualización en las tablas inferiores.
            </p>
          </Card>
        )}

        {/* Tabs */}
        {dataLoading ? (
          <div className="flex justify-center py-12">
            <div className="text-center">
              <Spinner />
              <p className="mt-4 text-gray-600">Cargando registros...</p>
            </div>
          </div>
        ) : (
          <>
          <div className="flex border-b border-gray-300 mt-12 mb-6 overflow-x-auto">
            <TabButton
              isActive={currentTab === 'miembros'}
              onClick={() => setCurrentTab('miembros')}
            >
              👥 Miembros ({membersOnly.length})
            </TabButton>
            <TabButton
              isActive={currentTab === 'visitantes'}
              onClick={() => setCurrentTab('visitantes')}
            >
              📋 Visitantes ({visitorsOnly.length})
            </TabButton>
            {permissions.canViewFullDetails && (
              <TabButton
                isActive={currentTab === 'maestro'}
                onClick={() => setCurrentTab('maestro')}
              >
                📊 Registro Maestro ({filteredMembers.length})
              </TabButton>
            )}
          </div>

          {/* Contenido de Tabs */}
          {currentTab === 'miembros' && (
            <ListadoRegistros
              list={membersOnly}
              title="Miembros de la Iglesia"
              showStatus={false}
              rolePermissions={{ role, ...permissions }}
              filterText={filterText}
              setFilterText={setFilterText}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}

          {currentTab === 'visitantes' && (
            <ListaVisitantes
              list={visitorsOnly}
              filterText={filterVisitantesText}
              setFilterText={setFilterVisitantesText}
            />
          )}

          {currentTab === 'maestro' && permissions.canViewFullDetails && (
            <ListadoRegistros
              list={filteredMembers}
              title="Registro Maestro de Personas"
              showStatus={true}
              rolePermissions={{ role, ...permissions }}
              filterText={filterText}
              setFilterText={setFilterText}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </>
        )}

        {/* Toast Notifications */}
        {notification && (
          <Toast
            message={notification.message}
            type={notification.type}
            onClose={hideNotification}
          />
        )}
      </div>
    </div>
  );
};

export default App;
