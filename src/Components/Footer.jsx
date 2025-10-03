import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-green-200 via-blue-50 to-green-100 border-t border-green-200 py-6 flex flex-col items-center text-center text-green-800 text-sm shadow-inner">
      <div className="max-w-4xl w-full flex flex-col md:flex-row justify-between items-center gap-2 px-4">
        <span className="font-bold text-fitlife-green text-lg">FitLife</span>
        <span className="">&copy; {new Date().getFullYear()} FitLife. Todos los derechos reservados.</span>
        <span className="flex gap-3">
          <a href="https://github.com/Gabriel-Garcia69/FitLife" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-blue-600">GitHub</a>
          <a href="mailto:soporte@fitlife.com" className="hover:underline hover:text-blue-600">Contacto</a>
        </span>
      </div>
    </footer>
  );
}
