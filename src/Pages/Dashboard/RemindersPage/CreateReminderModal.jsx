import React, { useState } from 'react';
import { useReminders } from './hooks/useReminders';

const initialState = {
  message: '',
  reminderType: '',
  scheduledTime: '',
  isRecurring: false,
  daysOfWeek: 127,
  startDate: '',
  endDate: '',
  timezone: 'America/Mexico_City',
  isActive: true,
};

const CreateReminderModal = ({ isOpen, onClose }) => {
  const { createReminder } = useReminders();
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Para daysOfWeek (bitmask), permite seleccionar días con checkboxes
  const handleDaysOfWeekChange = (dayIndex) => {
    setForm((prev) => {
      const newValue = prev.daysOfWeek ^ (1 << dayIndex);
      return { ...prev, daysOfWeek: newValue };
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    // Validar campos requeridos mínimos
    if (!form.message || !form.reminderType || !form.scheduledTime) {
      setError('Completa todos los campos obligatorios');
      setLoading(false);
      return;
    }
    try {
      // Mapear a camelCase y solo enviar campos necesarios
      const data = {
        message: form.message,
        reminderType: form.reminderType,
        scheduledTime: form.scheduledTime,
        isRecurring: form.isRecurring,
        startDate: form.startDate,
        timezone: form.timezone,
        isActive: form.isActive,
      };
      if (form.isRecurring) {
        data.daysOfWeek = form.daysOfWeek;
        if (form.endDate) data.endDate = form.endDate;
      }
  // debugReminderData(data);
      await createReminder(data);
      setForm(initialState);
      onClose();
    } catch (err) {
      // Mostrar el error real en consola
      // eslint-disable-next-line no-console
      console.error('ERROR AL CREAR RECORDATORIO', err, err?.response || err?.message || err);
      setError('Error al crear recordatorio');
    } finally {
      setLoading(false);
    }
  };

  // Cerrar modal al hacer click fuera del contenido
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm" onClick={handleBackdropClick}>
      <div className="bg-white/90 rounded-3xl shadow-2xl border border-green-100 p-8 w-full max-w-xl relative" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-green-700 text-2xl font-bold hover:text-red-500">×</button>
        <h2 className="text-2xl font-extrabold text-green-700 mb-4 text-center">Crear recordatorio</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="message"
            placeholder="Mensaje del recordatorio"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            value={form.message}
            onChange={handleChange}
            required
          />
          <select
            name="reminderType"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            value={form.reminderType}
            onChange={handleChange}
            required
          >
            <option value="" disabled hidden>Tipo de recordatorio</option>
            <option value="workout">Ejercicio</option>
            <option value="water">Agua</option>
            <option value="nutrition">Nutrición</option>
            <option value="custom">Personalizado</option>
          </select>
          <input
            type="time"
            name="scheduledTime"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            value={form.scheduledTime}
            onChange={handleChange}
            required
          />
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="isRecurring"
              checked={form.isRecurring}
              onChange={handleChange}
              id="isRecurring"
            />
            <label htmlFor="isRecurring" className="text-sm">Recurrente</label>
          </div>
          {form.isRecurring && (
            <div className="flex flex-wrap gap-2 mb-2">
              {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
                <label key={i} className="flex items-center gap-1 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!(form.daysOfWeek & (1 << i))}
                    onChange={() => handleDaysOfWeekChange(i)}
                  />
                  {d}
                </label>
              ))}
              <span className="text-xs text-gray-400 ml-2">Días de la semana</span>
            </div>
          )}
          <div className="flex gap-2">
            <input
              type="date"
              name="startDate"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              value={form.startDate}
              onChange={handleChange}
              placeholder="Fecha"
              required
            />
            {form.isRecurring && (
              <input
                type="date"
                name="endDate"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                value={form.endDate}
                onChange={handleChange}
                placeholder="Fecha fin (opcional)"
              />
            )}
          </div>
          {/* Zona horaria oculta/fija */}
          <input type="hidden" name="timezone" value={form.timezone} />
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold mb-1">Estado del recordatorio</span>
            <button
              type="button"
              aria-pressed={form.isActive}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold border shadow transition-all duration-200 w-fit focus:outline-none ring-2 ring-offset-2 ${form.isActive
                ? 'bg-gradient-to-r from-green-400 to-green-600 text-white border-green-600 ring-green-200 hover:scale-105'
                : 'bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 border-gray-400 ring-gray-200 hover:scale-105'}`}
              onClick={() => setForm(f => ({ ...f, isActive: !f.isActive }))}
            >
              {form.isActive ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  <span>Activo</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                  <span>Inactivo</span>
                </>
              )}
            </button>
            <span className={`text-xs mt-1 ${form.isActive ? 'text-green-700' : 'text-gray-500'}`}>
              {form.isActive ? 'El recordatorio está activado y se enviará en la fecha/hora programada.' : 'El recordatorio está desactivado y no se enviará hasta que lo actives.'}
            </span>
          </div>
          {error && <div className="text-red-600 text-center text-sm">{error}</div>}
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              onClick={onClose}
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-green-400 text-white rounded shadow hover:scale-105 transition"
              disabled={loading}
            >
              {loading ? 'Creando...' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateReminderModal;
