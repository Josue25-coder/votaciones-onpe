import { useState, useEffect } from 'react';
import {
  ChevronRight,
  User,
  FileText,
  Users,
  BarChart3,
  LogOut,
  ShieldCheck,
  Mail,
} from 'lucide-react';
import PartyDetails from './DePartidos';
import Statistics from './estadisticas';
import FloatingChatBot from './FloatingChatBot';
import { PARTIES, PoliticalParty } from '../data/partidos';

interface VotingScreenProps {
  voterName: string;
  voterDni: string;
  voterId: string;
  onLogout: () => void;
}

type ElectionType = 'presidencial' | 'alcaldía' | 'regional';

export default function VotingScreen({
  voterName,
  voterDni,
  voterId,
  onLogout,
}: VotingScreenProps) {
  const [selectedParty, setSelectedParty] = useState<PoliticalParty | null>(null);
  const [showStats, setShowStats] = useState(false);
  const [selectedType, setSelectedType] = useState<ElectionType>('presidencial');
  const [hasVoted, setHasVoted] = useState(false);
  const [votedParty, setVotedParty] = useState<PoliticalParty | null>(null);

  const storageKey = `vote_${voterDni}_${selectedType}`;

  const safeName = voterName && voterName.trim() !== '' ? voterName : 'Votante';
  const initials = safeName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  // Cargar voto previo
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const votedName = JSON.parse(saved);
      const found = PARTIES.find((p) => p.name === votedName);
      if (found) {
        setHasVoted(true);
        setVotedParty(found);
      }
    } else {
      setHasVoted(false);
      setVotedParty(null);
    }
  }, [storageKey]);

  const handleVote = (party: PoliticalParty) => {
    if (hasVoted) {
      alert('Ya has votado en esta categoría. No puedes votar nuevamente.');
      return;
    }

    localStorage.setItem(storageKey, JSON.stringify(party.name));
    setHasVoted(true);
    setVotedParty(party);

    alert(`✅ Tu voto por ${party.name} fue registrado exitosamente en la categoría ${selectedType}.`);

    setTimeout(() => {
      setShowStats(true);
    }, 2000);
  };

  if (showStats) {
    return (
      <Statistics
        voterName={voterName}
        onBack={() => setShowStats(false)}
        partiesData={PARTIES}
        votesData={[]}
      />
    );
  }

  if (selectedParty) {
    return (
      <PartyDetails
        party={selectedParty}
        onBack={() => setSelectedParty(null)}
        onVote={handleVote}
        hasVoted={hasVoted}
      />
    );
  }

  // Filtrar los partidos por tipo
  const filteredParties = PARTIES.filter((p) => p.election_type === selectedType);

  const titles: Record<ElectionType, string> = {
    presidencial: 'Elección Presidencial',
    alcaldía: 'Elecciones Municipales',
    regional: 'Gobiernos Regionales',
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-gradient-to-br from-slate-700 via-slate-600 to-slate-700">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-sm shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Seleccione su Partido Político</h1>
            <p className="text-slate-400 mt-1">Elecciones Generales 2026</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right text-white font-semibold">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>{safeName}</span>
              </div>
              <p className="text-sm text-slate-400">DNI: {voterDni}</p>
            </div>

            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {initials}
            </div>

            <button
              onClick={onLogout}
              className="text-slate-300 hover:text-white transition-colors p-2 hover:bg-slate-700 rounded-lg"
              title="Cerrar sesión"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* 🔹 Botones de selección de categoría */}
          <div className="flex justify-center gap-4 mb-10">
            {(['presidencial', 'alcaldía', 'regional'] as ElectionType[]).map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all shadow-md ${
                  selectedType === type
                    ? 'bg-blue-600 text-white shadow-blue-500/40'
                    : 'bg-slate-800/70 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}

            <button
              onClick={() => setShowStats(true)}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg"
            >
              <BarChart3 className="w-5 h-5" />
              Ver Estadísticas en Vivo
            </button>
          </div>

          {/* 🔹 Sección de partidos */}
          <h2 className="text-2xl font-bold text-white mb-6 border-b border-slate-600 pb-2">
            {titles[selectedType]}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredParties.map((party) => {
              const disabled = hasVoted && votedParty?.name !== party.name;

              return (
                <div
                  key={party.id}
                  onClick={() => !disabled && setSelectedParty(party)}
                  className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700 transition-all duration-300 ${
                    disabled
                      ? 'opacity-40 cursor-not-allowed'
                      : 'hover:border-slate-600 hover:shadow-2xl hover:scale-[1.02] cursor-pointer'
                  }`}
                >
                  <div
                    className="h-48 bg-cover bg-center relative"
                    style={{
                      backgroundImage: `url(${party.logo_url})`,
                      backgroundColor: party.color + '40',
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white mb-1">{party.name}</h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-4">
                      <div className="flex items-start gap-2 mb-2">
                        <User className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-sm text-slate-400">Presidente</p>
                          <p className="text-white font-semibold">{party.candidate_president}</p>
                        </div>
                      </div>
                      {party.candidate_vicepresident && (
                        <div className="flex items-start gap-2">
                          <User className="w-5 h-5 text-slate-500 flex-shrink-0 mt-1" />
                          <div>
                            <p className="text-sm text-slate-400">Vicepresidente</p>
                            <p className="text-white">{party.candidate_vicepresident}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-slate-300 text-sm">
                        <FileText className="w-4 h-4 text-green-400" />
                        <span>{party.proposals.length} Propuestas</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-300 text-sm">
                        <Users className="w-4 h-4 text-purple-400" />
                        <span>{party.representatives.length} Representantes</span>
                      </div>
                    </div>

                    <button
                      disabled={disabled}
                      className={`w-full font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
                        disabled
                          ? 'bg-gray-600 cursor-not-allowed text-gray-300'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                    >
                      {disabled ? 'Votación bloqueada' : 'Ver detalles y votar'}
                      {!disabled && <ChevronRight className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/80 border-t border-slate-700 mt-10">
        <div className="max-w-7xl mx-auto px-6 py-10 text-center text-slate-300">
          <div className="flex flex-wrap justify-center items-center gap-10 mb-6">
            <img src="/logo-onpe.png" alt="ONPE" className="h-10 opacity-80" />
            <img src="/reniec (1).png" alt="RENIEC" className="h-10 opacity-80" />
            <img src="/ministerio.png" alt="Ministerio del Interior" className="h-10 opacity-80" />
            <img src="/escudo.png" alt="Gobierno del Perú" className="h-10 opacity-80" />
          </div>

          <div className="flex justify-center items-center gap-3 mb-3 text-green-400">
            <ShieldCheck className="w-5 h-5" />
            <span className="font-medium">
              Página oficial segura con certificado SSL (https)
            </span>
          </div>

          <div className="flex justify-center items-center gap-2 text-slate-400 text-sm">
            <Mail className="w-4 h-4" />
            <span>soporte@votoelectronico.pe</span>
          </div>

          <p className="text-xs text-slate-500 mt-4">
            © 2026 Oficina Nacional de Procesos Electorales (ONPE). Todos los derechos reservados.
          </p>
        </div>
      </footer>

      <FloatingChatBot voterId={voterId} voterName={voterName} />
    </div>
  );
}
