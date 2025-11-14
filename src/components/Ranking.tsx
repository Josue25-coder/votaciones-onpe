import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { BarChart3, ArrowLeft, TrendingUp, Send } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

interface PoliticalParty {
  id: string;
  name: string;
  logo_url: string;
  color: string;
  candidate_president: string;
  election_type: string;
  vote_count?: number;
}

interface Comment {
  name: string;
  message: string;
}

export default function Ranking() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const partiesData: PoliticalParty[] = state?.partiesData || [];

  const [data, setData] = useState<Record<string, PoliticalParty[]>>({});
  const [predictions, setPredictions] = useState<Record<string, PoliticalParty | null>>({});
  const [activeCategory, setActiveCategory] = useState<string>("presidencial");

  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [newComment, setNewComment] = useState("");

  // --- Datos simulados por defecto por categoría
  const defaultComments: Record<string, Comment[]> = {
    presidencial: [
      { name: "María G.", message: "Vamos Fuerza Popular!!." },
      { name: "Carlos V.", message: "Vas a caer Keiko." },
      { name: "Lucía M.", message: "Arriba Porkyyyy." },
      { name: "Andrés P.", message: "Todo pinta que ganara el partido democratico." },
      { name: "Rosa Q.", message: "uf Unidad y Paz la tiene dificil." },
      { name: "Juan D.", message: "Vizcarra Vuelve." },
    ],
    regional: [
      { name: "Pedro R.", message: "Muy ajustado el resultado entre los dos primeros." },
      { name: "Sofía L.", message: "Sorprendente el cambio en las últimas semanas." },
      { name: "Diego T.", message: "Espero que los votos rurales aún no contados cambien algo." },
      { name: "Valeria C.", message: "Gran presentación visual de los datos." },
      { name: "Miguel H.", message: "El liderazgo de este candidato es evidente." },
      { name: "Carmen N.", message: "Me gustaría ver comparación con elecciones pasadas." },
    ],
    alcaldía: [
      { name: "Ricardo B.", message: "Los candidatos locales están haciendo buen trabajo." },
      { name: "Natalia P.", message: "El favorito sigue adelante, sin sorpresas." },
      { name: "José F.", message: "Me gusta cómo evoluciona la tendencia." },
      { name: "Diana L.", message: "Se nota una mejora en la participación ciudadana." },
      { name: "Fernando Z.", message: "El margen de diferencia es pequeño, interesante." },
      { name: "Elena M.", message: "Excelente visualización, clara y precisa." },
    ],
  };

  // --- Agrupar datos de partidos y calcular proyección
  useEffect(() => {
    if (partiesData.length === 0) return;

    const grouped: Record<string, PoliticalParty[]> = {};
    partiesData.forEach((party) => {
      const type = party.election_type.toLowerCase();
      if (!grouped[type]) grouped[type] = [];
      grouped[type].push(party);
    });

    Object.keys(grouped).forEach((key) => {
      grouped[key].sort((a, b) => (b.vote_count || 0) - (a.vote_count || 0));
    });

    setData(grouped);

    const simulatedPredictions: Record<string, PoliticalParty | null> = {};
    Object.entries(grouped).forEach(([category, parties]) => {
      if (parties.length === 0) simulatedPredictions[category] = null;
      else {
        const projected = parties.map((p) => ({
          ...p,
          future_votes: (p.vote_count || 0) * (1 + Math.random() * 0.15 - 0.05),
        }));
        projected.sort((a, b) => (b.future_votes || 0) - (a.future_votes || 0));
        simulatedPredictions[category] = projected[0];
      }
    });

    setPredictions(simulatedPredictions);
  }, [partiesData]);

  // --- Inicializar comentarios desde localStorage o usar default
  useEffect(() => {
    const saved = localStorage.getItem("ranking_comments");
    if (saved) {
      const parsed = JSON.parse(saved);
      // aseguramos que existan todas las categorías
      setComments({ ...defaultComments, ...parsed });
    } else {
      setComments(defaultComments);
      localStorage.setItem("ranking_comments", JSON.stringify(defaultComments));
    }
  }, []);

  // --- Guardar comentarios
  useEffect(() => {
    if (Object.keys(comments).length > 0) {
      localStorage.setItem("ranking_comments", JSON.stringify(comments));
    }
  }, [comments]);

  // --- Añadir nuevo comentario
  const addComment = () => {
    if (newComment.trim().length === 0) return;
    const newEntry: Comment = { name: "Tú", message: newComment.trim() };
    const updated = {
      ...comments,
      [activeCategory]: [newEntry, ...(comments[activeCategory] || [])],
    };
    setComments(updated);
    setNewComment("");
  };

  const categoryParties = data[activeCategory] || [];
  const predictedWinner = predictions[activeCategory];
  const lineData = categoryParties.map((p) => ({
    name: p.name,
    actual: p.vote_count,
    predicted: p.vote_count
      ? Math.round((p.vote_count || 0) * (1 + Math.random() * 0.2 - 0.1))
      : 0,
  }));

  const categoryComments = comments[activeCategory] || defaultComments[activeCategory];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-green-400" /> Ranking General
          </h1>
          <button
            onClick={() => navigate(-1)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-2 transition-all"
          >
            <ArrowLeft className="w-5 h-5" /> Volver
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Selector de categoría */}
        <div className="flex justify-center gap-4 mb-6">
          {["presidencial", "regional", "alcaldía"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-green-600 text-white"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Gráfico */}
        {categoryParties.length === 0 ? (
          <p className="text-center text-slate-400">No hay datos disponibles.</p>
        ) : (
          <>
            {predictedWinner && (
              <div className="bg-slate-800/70 border border-slate-700 p-4 rounded-xl mb-4 flex items-center justify-center gap-4">
                <TrendingUp className="text-green-400 w-6 h-6" />
                <p className="text-lg">
                  <span className="font-bold text-green-400">{predictedWinner.name}</span>{" "}
                  podría ganar en la categoría{" "}
                  <span className="capitalize">{activeCategory}</span> según la proyección actual.
                </p>
              </div>
            )}

            <div className="bg-slate-800/60 p-6 rounded-2xl shadow-lg border border-slate-700">
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#cbd5e1" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #475569",
                      color: "#f8fafc",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    stroke="#22c55e"
                    name="Votos actuales"
                    strokeWidth={3}
                    dot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="predicted"
                    stroke="#facc15"
                    name="Proyección"
                    strokeDasharray="5 5"
                    strokeWidth={3}
                    dot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {/* Comentarios */}
        <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700">
          <h3 className="text-2xl font-bold mb-4 text-center">Comentarios</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {categoryComments.slice(0, 6).map((c, i) => (
              <div
                key={i}
                className="bg-slate-700/50 border border-slate-600 rounded-xl p-4 shadow-sm hover:bg-slate-700/80 transition"
              >
                <p className="text-green-400 font-semibold mb-2">{c.name}</p>
                <p className="text-slate-200 italic">“{c.message}”</p>
              </div>
            ))}
          </div>

          {/* Agregar comentario */}
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Escribe un comentario..."
              className="flex-1 bg-slate-700 text-white p-3 rounded-xl border border-slate-600 outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={addComment}
              className="bg-green-600 hover:bg-green-700 flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold transition-all"
            >
              <Send className="w-5 h-5" /> Enviar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
