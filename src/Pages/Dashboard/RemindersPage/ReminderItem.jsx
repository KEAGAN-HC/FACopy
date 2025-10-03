import React from 'react';


const ReminderItem = ({ reminder, onEdit, onDelete, onToggle }) => {
    // Mapear campos del backend
    const {
        reminder_type,
        message,
        scheduled_time,
        is_active,
        is_recurring,
        start_date,
        end_date,
        next_run_at,
        channel,
    } = reminder;

    // Etiquetas legibles
    const typeLabel = {
        water: 'Agua',
        food: 'Comida',
        exercise: 'Ejercicio',
        general: 'General',
    }[reminder_type] || reminder_type;

    return (
        <div className="bg-white/90 rounded-3xl shadow-2xl border border-green-200 p-6 flex flex-col justify-between h-full">
            <div>
                <div className="flex flex-row items-center gap-3 mb-2">
                    <span className="inline-block bg-gradient-to-r from-pink-400 to-pink-600 rounded-full p-2">
                        <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#fff" /><path d="M12 7v5l3 3" stroke="#f472b6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                    <h2 className="text-xl font-bold text-pink-700 flex-grow">{message}</h2>
                    {is_active ? (
                        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold ml-auto">Activo</span>
                    ) : (
                        <span className="bg-gray-400 text-white px-3 py-1 rounded-full text-xs font-bold ml-auto">Inactivo</span>
                    )}
                </div>
                <div className="flex flex-wrap gap-2 mb-2 text-sm">
                    <span className="bg-pink-100 px-3 py-1 rounded-xl font-semibold">Hora: {scheduled_time ?? '-'}</span>
                    <span className="bg-pink-100 px-3 py-1 rounded-xl font-semibold">Tipo: {typeLabel ?? '-'}</span>
                    {is_recurring && <span className="bg-blue-100 px-3 py-1 rounded-xl font-semibold">Recurrente</span>}
                    {channel && <span className="bg-gray-100 px-3 py-1 rounded-xl font-semibold">Canal: {channel}</span>}
                </div>
                <div className="mb-2 text-gray-700 font-medium">
                    {start_date && <span className="mr-2">Inicio: {start_date}</span>}
                    {end_date && <span>Fin: {end_date}</span>}
                </div>
                {next_run_at && (
                    <div className="text-xs text-gray-500 mb-1">Próxima ejecución: {new Date(next_run_at).toLocaleString()}</div>
                )}
            </div>
            <div className="flex flex-row gap-2 mt-2">
                <button
                    className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-green-300 text-gray-900 rounded-full shadow font-semibold hover:scale-105 transition text-sm"
                    onClick={onToggle}
                >
                    {is_active ? 'Desactivar' : 'Activar'}
                </button>

                <button
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-green-400 text-white rounded-full shadow font-semibold hover:scale-105 transition text-sm"
                    onClick={onEdit}
                >
                    Editar
                </button>

                <button
                    className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-400 text-white rounded-full shadow font-semibold hover:scale-105 transition text-sm"
                    onClick={onDelete}
                >
                    Eliminar
                </button>
            </div>
        </div>
    );
};

export default ReminderItem;
