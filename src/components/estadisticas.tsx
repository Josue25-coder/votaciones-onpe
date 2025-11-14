import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, TrendingUp, Users } from 'lucide-react';

interface PoliticalParty {
  id: string;
  name: string;
  logo_url: string;
  color: string;
  candidate_president: string;
  election_type: string;
  vote_count?: number;
}

interface StatisticsProps {
  voterName: string;
  onBack: () => void;
  partiesData?: PoliticalParty[];
}

export default function Statistics({
  voterName,
  onBack,
  partiesData = []
}: StatisticsProps) {
  const [parties, setParties] = useState<PoliticalParty[]>([]);
  const [totalVotes, setTotalVotes] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('presidencial');
  const [visibleCount, setVisibleCount] = useState(10);

  const navigate = useNavigate();

  useEffect(() => {
    simulateStaticVotes();
  }, []);

  const simulateStaticVotes = () => {
    if (partiesData.length === 0) {
      setLoading(false);
      return;
    }

    // Votos fijos y categorías reales
    const staticVotes = partiesData.map((party, index) => ({
      ...party,
      vote_count: 200 + (index % 10) * 30,
      category: party.election_type, // usar categoría real
    }));

    const total = staticVotes.reduce((acc, p) => acc + (p.vote_count || 0), 0);
    const sorted = staticVotes.sort((a, b) => (b.vote_count || 0) - (a.vote_count || 0));

    setParties(sorted);
    setTotalVotes(total);
    setLoading(false);
  };

  const getPercentage = (votes: number = 0) => {
    if (totalVotes === 0) return 0;
    return ((votes / totalVotes) * 100).toFixed(1);
  };

  // Filtrar partidos por categoría activa
  const filteredParties = parties.filter(
    (party) => party.category.toLowerCase() === activeCategory.toLowerCase()
  );

  const visibleParties = filteredParties.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                <BarChart3 className="w-8 h-8 text-green-400" />
                Resultados en Tiempo Real
              </h1>
              <p className="text-slate-400 mt-1">Elecciones 2026</p>
            </div>
            <button
              onClick={onBack}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-2 transition-all"
            >
              Volver a votar
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Tarjetas resumen */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-blue-200" />
              <TrendingUp className="w-6 h-6 text-blue-200" />
            </div>
            <p className="text-blue-200 text-sm font-semibold">Total de Votos</p>
            <p className="text-4xl font-bold text-white mt-2">{totalVotes.toLocaleString()}</p>
          </div>

          <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <BarChart3 className="w-8 h-8 text-green-200" />
            </div>
            <p className="text-green-200 text-sm font-semibold">Partidos Participantes</p>
            <p className="text-4xl font-bold text-white mt-2">{parties.length}</p>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-purple-200" />
            </div>
            <p className="text-purple-200 text-sm font-semibold">Participación</p>
            <p className="text-4xl font-bold text-white mt-2">
              {totalVotes > 0 ? '100%' : '0%'}
            </p>
          </div>
        </div>

        {/* Botones de categoría */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {['presidencial', 'regional', 'alcaldía'].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setVisibleCount(10);
              }}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}

          {/* 🔹 Redirigir al ranking con datos */}
          <button
            className="px-6 py-2 rounded-full font-semibold bg-yellow-600 text-white hover:bg-yellow-700 transition-all"
            onClick={() => navigate('/ranking', { state: { partiesData: parties } })} // ✅ datos enviados
          >
            Ver Ranking
          </button>
        </div>

        {/* Lista de partidos */}
        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto"></div>
            <p className="text-slate-400 mt-4">Cargando estadísticas...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {visibleParties.length === 0 ? (
              <p className="text-center text-slate-400">No hay partidos en esta categoría.</p>
            ) : (
              visibleParties.map((party, index) => {
                const percentage = parseFloat(getPercentage(party.vote_count));
                const isLeader = index === 0 && (party.vote_count || 0) > 0;

                return (
                  <div
                    key={party.id}
                    className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border transition-all ${
                      isLeader
                        ? 'border-green-500 shadow-lg shadow-green-500/20'
                        : 'border-slate-700'
                    }`}
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          {isLeader && (
                            <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                              LÍDER
                            </div>
                          )}
                          <div
                            className="w-12 h-12 rounded-full"
                            style={{
                              backgroundImage: `url(${party.logo_url})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center'
                            }}
                          />
                          <div>
                            <h3 className="text-xl font-bold text-white">{party.name}</h3>
                            <p className="text-slate-400 text-sm">
                              {party.candidate_president}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-bold text-white">{percentage}%</p>
                          <p className="text-slate-400 text-sm">
                            {party.vote_count?.toLocaleString()} votos
                          </p>
                        </div>
                      </div>

                      <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: `${percentage}%`,
                            backgroundColor: party.color
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Botón "Ver más" */}
        {visibleParties.length < filteredParties.length && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setVisibleCount((prev) => prev + 10)}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-xl transition-all"
            >
              Ver más
            </button>
          </div>
        )}

        {/* Última actualización */}
        <div className="mt-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
          <p className="text-slate-400 text-sm text-center">
            Resultados simulados. Última actualización: {new Date().toLocaleTimeString()}
          </p>
        </div>
      </div>
    </div>
  );
}
