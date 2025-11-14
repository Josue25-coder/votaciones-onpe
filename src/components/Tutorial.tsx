import { useState, useEffect } from 'react';
import { X, ChevronRight, ChevronLeft, Check, Play } from 'lucide-react';

interface TutorialStep {
  title: string;
  description: string;
  target: string;
  position: 'top' | 'bottom' | 'left' | 'right';
}

const tutorialSteps: TutorialStep[] = [
  {
    title: "¡Bienvenido al Sistema Electoral!",
    description: "Te guiaremos paso a paso para que conozcas todas las funcionalidades. Haz clic en 'Siguiente' para continuar.",
    target: "welcome",
    position: "bottom"
  },
  {
    title: "Tu Información Personal",
    description: "Aquí puedes ver tu nombre completo y tu DNI. Esta información se mantiene privada y segura durante todo el proceso electoral.",
    target: "user-info",
    position: "bottom"
  },
  {
    title: "Botón de Cerrar Sesión",
    description: "Este botón te permite salir del sistema de forma segura cuando termines de votar. Siempre cierra sesión al finalizar.",
    target: "logout",
    position: "left"
  },
  {
    title: "Tipos de Elecciones",
    description: "Estos botones te permiten cambiar entre diferentes tipos de elecciones: Presidencial, Alcaldía y Regional. Cada una tiene sus propios partidos y candidatos.",
    target: "election-tabs",
    position: "bottom"
  },
  {
    title: "Ver Estadísticas en Vivo",
    description: "Con este botón puedes ver los resultados en tiempo real de las votaciones. Los datos se actualizan cada 5 segundos automáticamente.",
    target: "stats-button",
    position: "bottom"
  },
  {
    title: "Tarjetas de Partidos",
    description: "Cada tarjeta representa un partido político. Aquí verás el logo del partido, el nombre y una vista previa de la información.",
    target: "party-cards",
    position: "top"
  },
  {
    title: "Información del Candidato",
    description: "En cada tarjeta encontrarás el nombre del Presidente y Vicepresidente del partido, así como el número de propuestas que presentan.",
    target: "candidate-info",
    position: "top"
  },
  {
    title: "Botón Ver Detalles y Votar",
    description: "Al hacer clic aquí, verás todas las propuestas del partido y podrás confirmar tu voto. Es importante leer todas las propuestas antes de decidir.",
    target: "details-button",
    position: "top"
  },
  {
    title: "Página de Detalles del Partido",
    description: "Después de hacer clic en 'Ver detalles', verás una página con toda la información: candidatos, representantes y las 6 propuestas principales del partido.",
    target: "details-page",
    position: "bottom"
  },
  {
    title: "Confirmar tu Voto",
    description: "Una vez que hayas revisado toda la información, usa el botón azul 'Confirmar mi voto' para registrar tu elección. Solo puedes votar una vez.",
    target: "confirm-vote",
    position: "top"
  },
  {
    title: "Confirmación de Voto",
    description: "Después de votar, verás un mensaje de confirmación indicando que tu voto fue registrado exitosamente. Tu voto es secreto y seguro.",
    target: "vote-confirmation",
    position: "bottom"
  },
  {
    title: "Panel de Estadísticas",
    description: "En la vista de estadísticas verás gráficos con: Total de votos, Partidos participantes, Porcentaje de participación y gráficos de barras comparativos.",
    target: "stats-panel",
    position: "bottom"
  },
  {
    title: "¡Tutorial Completado!",
    description: "Ya conoces todas las funcionalidades del sistema. Recuerda: tu voto es importante, secreto y seguro. ¡Ahora puedes comenzar a explorar y votar!",
    target: "complete",
    position: "bottom"
  }
];

export default function TutorialModal({
  onClose,
  userDni
}: {
  onClose: () => void;
  userDni: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showDemo, setShowDemo] = useState(false);

  // Mostrar el tutorial solo si el usuario no lo ha visto antes
  useEffect(() => {
    const seenTutorial = localStorage.getItem(`tutorial_seen_${userDni}`);
    if (!seenTutorial) {
      setIsOpen(true);
    }
  }, [userDni]);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsOpen(false);
      localStorage.setItem(`tutorial_seen_${userDni}`, 'true');
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    setIsOpen(false);
    localStorage.setItem(`tutorial_seen_${userDni}`, 'true');
    onClose();
  };

  const startDemo = () => {
    setShowDemo(true);
    setCurrentStep(0);
  };

  const progress = ((currentStep + 1) / tutorialSteps.length) * 100;

  if (!isOpen) return null;

  const currentStepData = tutorialSteps[currentStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 p-4">
      {!showDemo ? (
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-4 max-w-2xl w-full border-2 border-blue-500 shadow-2xl max-h-[80vh] overflow-y-auto">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Play className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-4">
              ¡Bienvenido al Sistema Electoral!
            </h1>
            <p className="text-slate-300 text-lg mb-6">
              Te damos la bienvenida al sistema de votación digital de la ONPE.
            </p>
            <p className="text-slate-400 mb-8">
              Antes de comenzar, te recomendamos ver este tutorial rápido que te mostrará 
              cómo funciona el sistema, cómo navegar entre las opciones y cómo emitir tu voto 
              de forma segura.
            </p>
            
            <div className="bg-slate-700/50 rounded-xl p-6 mb-8">
              <h3 className="text-white font-semibold mb-4">En este tutorial aprenderás:</h3>
              <ul className="text-left text-slate-300 space-y-3">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Cómo navegar por las diferentes elecciones</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Cómo ver los partidos políticos y sus propuestas</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Cómo confirmar tu voto de manera segura</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Cómo ver las estadísticas en tiempo real</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Todos los botones y funcionalidades disponibles</span>
                </li>
              </ul>
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={handleSkip}
                className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all"
              >
                Omitir tutorial
              </button>
              <button
                onClick={startDemo}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all flex items-center gap-2 font-semibold"
              >
                <Play className="w-5 h-5" />
                Iniciar Tutorial
              </button>
            </div>
            
            <p className="text-slate-500 text-sm mt-6">
              Duración aproximada: 2-3 minutos
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-4 max-w-2xl w-full border-2 border-blue-500 shadow-2xl relative">
          <button
            onClick={handleSkip}
            className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="mb-6">
            <div className="flex justify-between text-sm text-slate-400 mb-2">
              <span>Paso {currentStep + 1} de {tutorialSteps.length}</span>
              <span>{Math.round(progress)}% completado</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-3">
              {currentStepData.title}
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              {currentStepData.description}
            </p>
          </div>

          <div className="bg-slate-700/30 rounded-xl p-6 mb-6 min-h-[200px] flex items-center justify-center">
            {/* Contenido visual de cada paso */}
            {currentStep === 0 && (
              <div className="text-center">
                <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-12 h-12 text-white" />
                </div>
                <p className="text-white font-semibold">Sistema Electoral ONPE</p>
              </div>
            )}

            {currentStep === 1 && (
              <div className="bg-slate-800 rounded-lg p-4 w-full max-w-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold">Erik García</p>
                    <p className="text-slate-400 text-sm">DNI: 12345678</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">EG</span>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="text-center">
                <button className="px-6 py-3 bg-red-600 text-white rounded-lg flex items-center gap-2">
                  <X className="w-5 h-5" />
                  Cerrar Sesión
                </button>
                <p className="text-slate-400 mt-3 text-sm">Click aquí para salir del sistema</p>
              </div>
            )}

            {currentStep === 3 && (
              <div className="flex gap-3">
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold">
                  Presidencial
                </button>
                <button className="px-6 py-3 bg-slate-700 text-white rounded-lg">
                  Alcaldía
                </button>
                <button className="px-6 py-3 bg-slate-700 text-white rounded-lg">
                  Regional
                </button>
              </div>
            )}

            {currentStep === 4 && (
              <button className="px-6 py-3 bg-green-600 text-white rounded-lg flex items-center gap-2 font-semibold">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Ver Estadísticas en Vivo
              </button>
            )}

            {currentStep === 5 && (
              <div className="bg-slate-800 rounded-xl p-4 w-full max-w-sm border border-slate-700">
                <div className="w-full h-32 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center mb-3">
                  <span className="text-white text-4xl font-bold">A</span>
                </div>
                <h3 className="text-white font-bold mb-2">Alianza para el Progreso</h3>
              </div>
            )}

            {currentStep === 6 && (
              <div className="bg-slate-800 rounded-xl p-4 w-full max-w-sm">
                <p className="text-slate-400 text-sm mb-1">Presidente</p>
                <p className="text-white font-semibold mb-3">César Acuña</p>
                <p className="text-slate-400 text-sm mb-1">Vicepresidente</p>
                <p className="text-white font-semibold mb-3">Carmen Omonte</p>
                <div className="flex items-center gap-2 text-emerald-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="text-sm">6 Propuestas</span>
                </div>
              </div>
            )}

            {currentStep === 7 && (
              <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center gap-2">
                Ver detalles y votar
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {currentStep >= 8 && currentStep <= 10 && (
              <div className="text-center">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <p className="text-white font-semibold">Vista de confirmación</p>
                <p className="text-slate-400 text-sm mt-2">Aquí confirmas tu voto</p>
              </div>
            )}

            {currentStep === 11 && (
              <div className="bg-slate-800 rounded-xl p-4 w-full">
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-blue-600 rounded-lg p-3 text-center">
                    <p className="text-white text-2xl font-bold">10,050</p>
                    <p className="text-blue-200 text-xs">Total Votos</p>
                  </div>
                  <div className="bg-green-600 rounded-lg p-3 text-center">
                    <p className="text-white text-2xl font-bold">30</p>
                    <p className="text-green-200 text-xs">Partidos</p>
                  </div>
                  <div className="bg-purple-600 rounded-lg p-3 text-center">
                    <p className="text-white text-2xl font-bold">100%</p>
                    <p className="text-purple-200 text-xs">Participación</p>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 12 && (
              <div className="text-center">
                <div className="w-24 h-24 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-white text-xl font-bold mb-2">¡Tutorial Completado!</h3>
                <p className="text-slate-300">Ya puedes explorar el sistema y emitir tu voto.</p>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center mt-4">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                currentStep === 0
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  : 'bg-slate-700 hover:bg-slate-600 text-white'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Anterior
            </button>

            <button
              onClick={handleNext}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2 font-semibold"
            >
              {currentStep === tutorialSteps.length - 1 ? (
                <>
                  Finalizar
                  <Check className="w-5 h-5" />
                </>
              ) : (
                <>
                  Siguiente
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
