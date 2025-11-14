import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Minimize2, Maximize2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  voter_id: string;
  message: string;
  is_bot: boolean;
  created_at: string;
}

interface FloatingChatBotProps {
  voterId: string;
  voterName: string;
}

export default function FloatingChatBot({ voterId, voterName }: FloatingChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      loadMessages();
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadMessages = () => {
    const welcomeMessage: ChatMessage = {
      id: 'welcome',
      voter_id: voterId,
      message: `¡Hola ${voterName.split(' ')[0]}! Soy tu asistente virtual del sistema electoral. Puedo ayudarte con información sobre:\n\n• Los partidos políticos y sus propuestas\n• El proceso de votación\n• Los candidatos y sus planes de gobierno\n• Resultados electorales\n• Dudas sobre el sistema de votación\n\n¿En qué puedo ayudarte hoy?`,
      is_bot: true,
      created_at: new Date().toISOString()
    };
    setMessages([welcomeMessage]);
  };

  const getBotResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();

    if (msg.includes('hola') || msg.includes('buenos días') || msg.includes('buenas tardes')) {
      return '¡Hola! ¿En qué puedo ayudarte con el proceso electoral?';
    }

    // Nuevas respuestas agregadas
    if (msg.includes('como estas') || msg.includes('cómo estás') || msg.includes('como te encuentras')) {
      return '¡Estoy muy bien! Gracias por preguntar. Estoy listo para ayudarte con cualquier pregunta sobre el proceso electoral. ¿En qué puedo asistirte hoy?';
    }

    if (msg.includes('tengo una pregunta') || msg.includes('tengo una duda') || msg.includes('pregunta')) {
      return '¡Claro! Adelante, cuéntame qué te gustaría saber. Estoy aquí para responder todas tus dudas sobre las elecciones.';
    }

    if (msg.includes('me ayudas') || msg.includes('me ayuda') || msg.includes('ayuda')) {
      return '¡Por supuesto! Con gusto te ayudo. ¿Sobre qué tema necesitas información: partidos, candidatos, proceso de votación o resultados?';
    }

    // Respuestas existentes mejoradas
    if (msg.includes('votar') || msg.includes('como voto')) {
      return 'Para votar, sigue estos pasos:\n1. Selecciona el tipo de elección (Presidencial, Alcaldía o Regional)\n2. Revisa los partidos disponibles y sus propuestas\n3. Haz clic en "Ver detalles" del partido de tu preferencia\n4. Lee cuidadosamente las propuestas y candidatos\n5. Confirma tu voto\n\nTu voto es secreto y solo puedes votar una vez.';
    }

    if (msg.includes('partido') || msg.includes('partidos')) {
      return 'Contamos con 6 partidos políticos principales en estas elecciones:\n\n• Alianza para el Progreso - Enfoque en educación y empleo\n• Fuerza Popular - Reducción de impuestos y seguridad\n• Acción Popular - Descentralización y agricultura\n• Partido Morado - Reforma judicial y anticorrupción\n• Perú Libre - Nacionalización y servicios públicos\n• Renovación Popular - Liberalización económica\n\nPuedes ver los detalles de cada uno en la pantalla principal.';
    }

    if (msg.includes('propuesta') || msg.includes('plan') || msg.includes('programa')) {
      return 'Cada partido presenta propuestas en áreas clave:\n\n• Educación y salud\n• Economía y empleo\n• Seguridad ciudadana\n• Infraestructura\n• Medio ambiente\n• Justicia y anticorrupción\n\nPuedes revisar las propuestas específicas de cada partido haciendo clic en "Ver detalles".';
    }

    if (msg.includes('resultado') || msg.includes('estadística') || msg.includes('ganando')) {
      return 'Puedes ver los resultados en tiempo real haciendo clic en el botón "Ver Estadísticas en Vivo" en la pantalla principal. Los resultados se actualizan automáticamente cada 5 segundos y muestran:\n\n• Porcentaje de votos por partido\n• Total de votos registrados\n• Partido líder actual\n• Gráficos de barras comparativos';
    }

    if (msg.includes('segur') || msg.includes('confiabl')) {
      return 'El sistema electoral digital de la ONPE garantiza:\n\n✓ Voto secreto y anónimo\n✓ Encriptación de datos\n✓ Un voto por persona\n✓ Auditoría en tiempo real\n✓ Respaldo de información\n✓ Transparencia total\n\nTu voto está 100% protegido y es completamente confidencial.';
    }

    if (msg.includes('dni') || msg.includes('documento')) {
      return 'Tu DNI se utiliza para:\n\n• Identificarte como votante registrado\n• Garantizar que solo votes una vez\n• Mantener un registro seguro del proceso\n\nTu información personal está protegida según la Ley de Protección de Datos Personales.';
    }

    if (msg.includes('gracias')) {
      return '¡De nada! Es un placer ayudarte. Si tienes más preguntas sobre el proceso electoral, no dudes en consultarme. ¡Tu voto es importante! 🗳️';
    }

    if (msg.includes('ayuda') || msg.includes('help')) {
      return 'Puedo ayudarte con:\n\n📋 Información sobre partidos y candidatos\n🗳️ Proceso de votación paso a paso\n📊 Resultados y estadísticas\n🔒 Seguridad del sistema\n📱 Uso de la plataforma\n\n¿Sobre qué tema específico necesitas información?';
    }

    return 'Gracias por tu pregunta. Para información más específica, te recomiendo:\n\n• Revisar los detalles de cada partido político\n• Consultar las propuestas en la sección de cada candidato\n• Ver las estadísticas en tiempo real\n• Contactar con el soporte técnico de la ONPE\n\n¿Hay algo más en lo que pueda ayudarte?';
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      voter_id: voterId,
      message: input,
      is_bot: false,
      created_at: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    setTimeout(() => {
      const botResponse = getBotResponse(input);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        voter_id: voterId,
        message: botResponse,
        is_bot: true,
        created_at: new Date().toISOString()
      };

      setMessages(prev => [...prev, botMessage]);
      setLoading(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-700 text-white rounded-full shadow-2xl hover:shadow-3xl hover:scale-110 transition-all duration-300 flex items-center justify-center z-40 border-4 border-purple-500"
        >
          <MessageCircle className="w-8 h-8" />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-96 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 flex flex-col z-50 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-4 flex items-center justify-between">
            <div>
              <h3 className="text-white font-bold">Asistente Electoral</h3>
              <p className="text-purple-100 text-sm">Siempre disponible</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-purple-600 p-2 rounded-lg transition-colors"
              >
                {isMinimized ? <Maximize2 className="w-5 h-5" /> : <Minimize2 className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-purple-600 p-2 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-2 ${message.is_bot ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[75%] rounded-lg p-3 text-sm ${
                        message.is_bot
                          ? 'bg-slate-700 text-slate-100'
                          : 'bg-purple-600 text-white'
                      }`}
                    >
                      <p className="whitespace-pre-line leading-relaxed">{message.message}</p>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex gap-2 justify-start">
                    <div className="bg-slate-700 rounded-lg p-3">
                      <Loader2 className="w-4 h-4 text-slate-400 animate-spin" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-slate-700 p-3 flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Escribe aquí..."
                  className="flex-1 bg-slate-700 text-white px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 text-sm placeholder-slate-400"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  className="bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 text-white px-4 py-2 rounded-lg transition-all disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}