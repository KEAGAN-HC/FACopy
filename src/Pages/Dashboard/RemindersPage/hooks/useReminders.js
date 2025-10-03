import { useState, useEffect } from 'react';
import { getRemindersApi, createReminderApi, deleteReminderApi, toggleReminderApi } from '../../../../Api/remindersApi';
import { useAuth } from '../../../../context/AuthContext';

export function useReminders() {
  const { token } = useAuth();
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchReminders = () => {
    if (!token) return;
    setLoading(true);
    getRemindersApi(token)
      .then(data => {
        setReminders(data);
        setError(null);
      })
      .catch(err => {
        setError('Error al cargar recordatorios');
      })
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    fetchReminders();
    // eslint-disable-next-line
  }, [token]);

  // Crear recordatorio y actualizar lista
  const createReminder = async (data) => {
    if (!token) throw new Error('No autenticado');
  // debugToken(token);
    const newReminder = await createReminderApi(data, token);
    setReminders((prev) => [newReminder, ...prev]);
    return newReminder;
  };

  // Eliminar recordatorio y actualizar lista
  const deleteReminder = async (id) => {
    if (!token) throw new Error('No autenticado');
    await deleteReminderApi(id, token);
    fetchReminders();
  };


  // Activar/desactivar recordatorio y actualizar lista
  const toggleReminder = async (id, currentActive) => {
    if (!token) throw new Error('No autenticado');
    // Enviar el valor opuesto al actual
    await toggleReminderApi(id, !currentActive, token);
    fetchReminders();
  };

  return { reminders, loading, error, createReminder, deleteReminder, toggleReminder, refetchReminders: fetchReminders };
}
