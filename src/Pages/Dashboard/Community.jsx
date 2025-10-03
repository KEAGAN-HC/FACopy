import React from "react";

function EventCard({ title, date, description }) {
  return (
    <div className="bg-white/90 border border-green-100 rounded-2xl p-6 shadow-lg flex flex-col gap-2 hover:scale-105 transition-transform duration-200">
      <h3 className="text-xl font-bold text-green-700 mb-1 drop-shadow">{title}</h3>
      <span className="text-xs text-green-500 font-semibold mb-2">{date}</span>
      <p className="text-gray-700">{description}</p>
    </div>
  );
}

function AlertCard({ message, type }) {
  let color = '';
  if (type === 'info') color = 'bg-blue-100 text-blue-700 border-blue-300';
  else if (type === 'warning') color = 'bg-yellow-100 text-yellow-800 border-yellow-300';
  else color = 'bg-green-100 text-green-700 border-green-300';
  return (
    <div className={`rounded-xl px-5 py-3 mb-3 border font-semibold shadow ${color} backdrop-blur-md`}> 
      {message}
    </div>
  );
}

export default function Community() {
  // Datos simulados
  const events = [
    {
      title: 'Reto 10K FitLife',
      date: '22 de septiembre, 2025',
      description: 'Únete al reto de correr 10 kilómetros y gana premios exclusivos.'
    },
    {
      title: 'Clase de Yoga al Aire Libre',
      date: '25 de septiembre, 2025',
      description: 'Participa en una sesión de yoga gratuita en el parque central.'
    },
    {
      title: 'Webinar: Nutrición Inteligente',
      date: '28 de septiembre, 2025',
      description: 'Aprende sobre hábitos alimenticios saludables con expertos.'
    }
  ];
  const alerts = [
    { message: '¡Nuevo evento disponible! Inscríbete al Reto 10K.', type: 'info' },
    { message: 'Recuerda registrar tu progreso semanal para ganar medallas.', type: 'warning' },
    { message: 'La comunidad ha alcanzado 1000 miembros activos. ¡Gracias!', type: 'success' }
  ];

  return (
    <div className="mt-8 min-h-screen w-full bg-gradient-to-br from-green-100 via-blue-50 to-white flex flex-col items-center pt-20 pb-10">
      <div className="w-full max-w-5xl mx-auto">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-4 mb-2">
            <span className="inline-flex items-center justify-center rounded-full bg-green-200 p-3 shadow-lg">
              <svg xmlns='http://www.w3.org/2000/svg' className='h-8 w-8 text-green-600' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' /></svg>
            </span>
            <h1 className="text-4xl font-extrabold text-green-700 drop-shadow-lg">Comunidad FitLife</h1>
          </div>
          <p className="text-lg text-green-900/80 font-medium text-center max-w-xl">Participa en eventos, recibe alertas y mantente conectado con la comunidad FitLife.</p>
        </div>
        {/* Alertas */}
        <div className="mb-10 flex flex-col items-center">
          {alerts.map((alert, idx) => (
            <AlertCard key={idx} message={alert.message} type={alert.type} />
          ))}
        </div>
        {/* Eventos */}
        <div className="bg-white/90 rounded-3xl shadow-2xl border border-green-100 p-8 flex flex-col gap-8">
          <h2 className="text-2xl font-bold text-fitlife-green mb-6 text-center drop-shadow-lg">Próximos eventos</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event, idx) => (
              <EventCard key={idx} {...event} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
