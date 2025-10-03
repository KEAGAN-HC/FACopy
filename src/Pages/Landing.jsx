import React, { useState } from "react";
import FitLife from "../assets/FitLife.svg";

export default function Landing() {
    const [hoveredCard, setHoveredCard] = useState(null);

    return (
        <div className="min-h-screen mt-18 bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50 flex flex-col items-center justify-center p-6">
            {/* Hero Section */}
            <div className="max-w-6xl w-full flex flex-col items-center mb-12">
                {/* Logo */}
          <img src={FitLife} alt="FitLife Logo" className="h-28 w-28 drop-shadow-lg rounded-full border-4 border-green-300 bg-white/80" />

                <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-green-600 via-emerald-500 to-blue-500 bg-clip-text text-transparent text-center mb-4 leading-tight">
                    Bienvenido a FitLife
                </h1>

                <p className="text-lg md:text-xl text-gray-700 font-medium text-center max-w-2xl mb-8 leading-relaxed">
                    Tu plataforma integral para llevar un control de tu nutrición, entrenamientos y bienestar. Regístrate gratis y comienza a transformar tu vida saludable hoy mismo.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center mb-4">
                    <button className="bg-white text-green-600 px-8 py-4 rounded-full shadow-lg font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center border-2 border-green-500">
                        Iniciar sesión
                    </button>
                    <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-full shadow-lg font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center">
                        Registrarse gratis
                    </button>
                </div>

                <p className="text-sm text-gray-500 mt-2">✨ Sin tarjeta de crédito • Totalmente gratis</p>
            </div>

            {/* Features Grid */}
            <div className="max-w-6xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                <FeatureCard
                    emoji="🥗"
                    title="Nutrición Inteligente"
                    description="Registra tus comidas, recibe recomendaciones personalizadas y visualiza tu progreso nutricional."
                    bgColor="from-green-50 to-emerald-50"
                    textColor="text-green-700"
                    isHovered={hoveredCard === 0}
                    onHover={() => setHoveredCard(0)}
                    onLeave={() => setHoveredCard(null)}
                />

                <FeatureCard
                    emoji="🏋️‍♂️"
                    title="Entrenamientos Personalizados"
                    description="Crea, sigue y ajusta tus rutinas de ejercicio. Lleva el control de tu avance y mantente motivado."
                    bgColor="from-blue-50 to-cyan-50"
                    textColor="text-blue-700"
                    isHovered={hoveredCard === 1}
                    onHover={() => setHoveredCard(1)}
                    onLeave={() => setHoveredCard(null)}
                />

                <FeatureCard
                    emoji="⏰"
                    title="Recordatorios Saludables"
                    description="Configura alertas para no olvidar tus hábitos saludables y mantenerte en el camino correcto."
                    bgColor="from-yellow-50 to-amber-50"
                    textColor="text-yellow-700"
                    isHovered={hoveredCard === 2}
                    onHover={() => setHoveredCard(2)}
                    onLeave={() => setHoveredCard(null)}
                />

                <FeatureCard
                    emoji="🤝"
                    title="Comunidad FitLife"
                    description="Conecta con otros usuarios, comparte logros y encuentra inspiración en la comunidad."
                    bgColor="from-pink-50 to-rose-50"
                    textColor="text-pink-700"
                    isHovered={hoveredCard === 3}
                    onHover={() => setHoveredCard(3)}
                    onLeave={() => setHoveredCard(null)}
                />
            </div>
        </div>
    );
}

function FeatureCard({ emoji, title, description, bgColor, textColor, isHovered, onHover, onLeave }) {
    return (
        <div
            className={`bg-gradient-to-br ${bgColor} rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center border border-white/50 cursor-pointer ${isHovered ? '-translate-y-2' : ''
                }`}
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
        >
            <div className={`text-5xl mb-3 transform transition-transform duration-300 ${isHovered ? 'scale-125' : ''
                }`}>
                {emoji}
            </div>
            <h2 className={`text-xl font-bold ${textColor} mb-2`}>
                {title}
            </h2>
            <p className={`${textColor} text-sm leading-relaxed opacity-90`}>
                {description}
            </p>
        </div>
    );
}