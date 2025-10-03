import React, { useState } from 'react';
import RemindersList from './RemindersList';
import CreateReminderModal from './CreateReminderModal';

const RemindersPage = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen w-full mt-8 bg-gradient-to-br from-green-100 via-blue-50 to-white flex flex-col items-center pt-20 pb-10">
      <div className="w-full max-w-4xl mx-auto">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-4 mb-2">
            <span className="inline-flex items-center justify-center rounded-full bg-green-200 p-3 shadow-lg">
              <svg xmlns='http://www.w3.org/2000/svg' className='h-8 w-8 text-green-600' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' /></svg>
            </span>
            <h1 className="text-4xl font-extrabold text-green-700 drop-shadow-lg">Tus recordatorios saludables</h1>
          </div>
          <p className="text-lg text-green-900/80 font-medium text-center max-w-xl">¡No olvides cuidar tu bienestar! Aquí puedes gestionar tus recordatorios para mantenerte motivado y saludable cada día.</p>
        </div>
        {/* Lista y botón juntos, solo la lista es scrollable */}
        <div className="bg-white/90 rounded-3xl shadow-2xl border border-green-100 p-8 max-h-[70vh] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-extrabold text-fitlife-green tracking-tight drop-shadow-lg">Recordatorios</h2>
            <button
              className="bg-gradient-to-r from-blue-500 to-green-400 text-white px-5 py-2 rounded-full shadow-lg font-semibold hover:scale-105 transition"
              onClick={() => setShowModal(true)}
            >
              + Nuevo recordatorio
            </button>
          </div>
          <div className="py-2 px-2 overflow-y-auto scrollbar-thin scrollbar-thumb-green-200 scrollbar-track-transparent pr-2 flex-1">
            <RemindersList noHeader />
          </div>
        </div>
        <CreateReminderModal isOpen={showModal} onClose={() => setShowModal(false)} />
      </div>
    </div>
  );
};

export default RemindersPage;
