import React from "react";

function MetricCard({ label, value, unit, color }) {
  return (
    <div className="bg-white/90 border border-green-100 rounded-2xl p-6 shadow-lg flex flex-col items-center gap-2">
      <span className="text-sm font-medium text-green-700">{label}</span>
      <span className="text-2xl font-bold text-green-700">{value} <span className="text-base font-normal">{unit}</span></span>
    </div>
  );
}

function SleepCard({ hours, quality }) {
  return (
    <div className="bg-white/90 border border-green-100 rounded-2xl p-6 shadow-lg flex flex-col items-center gap-2">
      <span className="text-sm font-medium text-green-700">Sueño</span>
      <span className="text-2xl font-bold text-green-700">{hours} <span className="text-base font-normal">h</span></span>
      <span className="text-xs text-gray-500">Calidad: {quality}</span>
    </div>
  );
}

export default function Wearables() {
  // Datos simulados
  const metrics = [
    { label: 'Pasos', value: 8234, unit: 'pasos' },
    { label: 'Ritmo cardíaco', value: 74, unit: 'bpm' },
    { label: 'Calorías activas', value: 540, unit: 'kcal' },
  ];
  const sleep = { hours: 7.2, quality: 'Buena' };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-100 via-blue-50 to-white flex flex-col items-center pt-20 pb-10">
      <div className="w-full max-w-3xl mx-auto">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-4 mb-2">
            <span className="inline-flex items-center justify-center rounded-full bg-green-200 p-3 shadow-lg">
              <svg xmlns='http://www.w3.org/2000/svg' className='h-8 w-8 text-green-600' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' /></svg>
            </span>
            <h1 className="text-4xl font-extrabold text-green-700 drop-shadow-lg">Tus métricas de salud</h1>
          </div>
          <p className="text-lg text-green-900/80 font-medium text-center max-w-xl">Visualiza y analiza las métricas de tus dispositivos inteligentes para mantenerte saludable y motivado.</p>
        </div>
        <div className="bg-white/90 rounded-3xl shadow-2xl border border-green-100 p-8 flex flex-col gap-8">
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            {metrics.map((m, idx) => (
              <MetricCard key={idx} {...m} />
            ))}
            <SleepCard {...sleep} />
          </div>
          <div className="bg-white/90 border border-green-100 rounded-2xl p-6 shadow-lg mt-4">
            <h2 className="text-lg font-semibold text-green-700 mb-2">Consejo saludable</h2>
            <p className="text-gray-700">¡Sigue moviéndote! Intenta alcanzar los 10,000 pasos diarios y mantén un ritmo cardíaco saludable durante tus entrenamientos.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
