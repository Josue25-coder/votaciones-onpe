import { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, ArrowLeft, Loader2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  voter_id: string;
  message: string;
  is_bot: boolean;
  created_at: string;
}

interface ChatBotProps {
  voterName: string;
  voterId: string;
}

export default function ChatBot({ voterName = "Usuario", voterId = "demo-001" }: ChatBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadMessages();
  }, []);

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

    // Nuevas respuestas
    if (msg.includes('como estas') || msg.includes('cómo estás') || msg.includes('como te encuentras')) {
      return '¡Estoy muy bien! Gracias por preguntar. Estoy listo para ayudarte con cualquier pregunta sobre el proceso electoral. ¿En qué puedo asistirte hoy?';
    }

    if (msg.includes('tengo una pregunta') || msg.includes('tengo una duda') || msg.includes('pregunta')) {
      return '¡Claro! Adelante, cuéntame qué te gustaría saber. Estoy aquí para responder todas tus dudas sobre las elecciones.';
    }

    if (msg.includes('me ayudas') || msg.includes('me ayuda') || msg.includes('ayuda')) {
      return '¡Por supuesto! Con gusto te ayudo. ¿Sobre qué tema necesitas información: partidos, candidatos, proceso de votación o resultados?';
    }

    // Respuestas existentes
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
    const currentInput = input;
    setInput('');
    setLoading(true);

    setTimeout(() => {
      const botResponse = getBotResponse(currentInput);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        voter_id: voterId,
        message: botResponse,
        is_bot: true,
        created_at: new Date().toISOString()
      };

      setMessages(prev => [...prev, botMessage]);
      setLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => window.location.reload()}
              className="text-slate-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                <Bot className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Asistente Virtual Electoral</h1>
                <p className="text-sm text-slate-400">Siempre disponible para ayudarte</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-8 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.is_bot ? 'justify-start' : 'justify-end'}`}
            >
              {message.is_bot && (
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-6 h-6 text-white" />
                </div>
              )}
              <div
                className={`max-w-[70%] rounded-2xl p-4 ${
                  message.is_bot
                    ? 'bg-slate-700/50 text-slate-100'
                    : 'bg-blue-600 text-white'
                }`}
              >
                <p className="whitespace-pre-line leading-relaxed">{message.message}</p>
                <p className="text-xs opacity-70 mt-2">
                  {new Date(message.created_at).toLocaleTimeString()}
                </p>
              </div>
              {!message.is_bot && (
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-6 h-6 text-white" />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="bg-slate-700/50 rounded-2xl p-4">
                <Loader2 className="w-5 h-5 text-slate-400 animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t border-slate-700 bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Escribe tu pregunta aquí..."
              className="flex-1 bg-slate-700 text-white px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 placeholder-slate-400"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 text-white px-8 py-4 rounded-xl transition-all flex items-center gap-2 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
              Enviar
            </button>
          </div>
          <p className="text-slate-500 text-xs text-center mt-3">
            Este asistente virtual está diseñado para ayudarte con el proceso electoral
          </p>
        </div>
      </div>
    </div>
  );
}