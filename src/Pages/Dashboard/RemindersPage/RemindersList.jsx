import React, { useState } from 'react';
import { useReminders } from './hooks/useReminders';
import ReminderItem from './ReminderItem';
import EditReminderModal from './EditReminderModal';
import { useAuth } from '../../../context/AuthContext';

const RemindersList = ({ noHeader = false }) => {
  const { reminders, loading, error, refetchReminders, deleteReminder, toggleReminder } = useReminders();
  // Manejar toggle (activar/desactivar)
  const handleToggle = async (reminder) => {
    try {
      await toggleReminder(reminder.id, reminder.is_active);
    } catch (err) {
      alert(err.message || 'Error al activar/desactivar recordatorio');
    }
  };
  const { token } = useAuth();
  const [editModal, setEditModal] = useState({ open: false, reminder: null });

  // Refrescar la lista tras editar
  const handleUpdated = () => refetchReminders();

  // Manejar borrado con confirmación
  const handleDelete = async (reminder) => {
    if (window.confirm(`¿Seguro que deseas eliminar el recordatorio "${reminder.message}"?`)) {
      try {
        await deleteReminder(reminder.id);
      } catch (err) {
        alert(err.message || 'Error al eliminar recordatorio');
      }
    }
  };

  return (
    <div className="w-full">
      {!noHeader && (
        <h1 className="mb-8 text-3xl font-extrabold text-fitlife-green text-center tracking-tight drop-shadow-lg">
          Recordatorios
        </h1>
      )}
      {loading && <div className="text-green-600 text-center">Cargando recordatorios...</div>}
      {error && <div className="text-red-600 text-center">{error}</div>}
      {reminders.length === 0 && !loading && <div className="text-gray-600 text-center">No tienes recordatorios.</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reminders.map(reminder => (
          <ReminderItem
            key={reminder.id}
            reminder={reminder}
            onEdit={() => setEditModal({ open: true, reminder })}
            onDelete={() => handleDelete(reminder)}
            onToggle={() => handleToggle(reminder)}
          />
        ))}
      </div>
      <EditReminderModal
        isOpen={editModal.open}
        onClose={() => setEditModal({ open: false, reminder: null })}
        reminder={editModal.reminder}
        token={token}
        onUpdated={handleUpdated}
      />
    </div>
  );
};

export default RemindersList;
