import { ArrowLeft, User, Users, FileText, CheckCircle } from 'lucide-react';

interface Representative {
  name: string;
  position: string;
}

interface PoliticalParty {
  name: string;
  logo_url: string;
  color: string;
  election_type: string;
  candidate_president: string;
  candidate_vicepresident?: string;
  representatives: Representative[];
  proposals: string[];
}

interface PartyDetailsProps {
  party: PoliticalParty;
  onBack: () => void;
  onVote: (party: PoliticalParty) => void;
  hasVoted: boolean;
}

export default function PartyDetails({ party, onBack, onVote, hasVoted }: PartyDetailsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Volver a la lista</span>
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
          <div
            className="h-64 bg-cover bg-center relative"
            style={{
              backgroundImage: `url(${party.logo_url})`,
              backgroundColor: party.color + '40'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-slate-900/30"></div>
            <div className="absolute bottom-8 left-8">
              <h1 className="text-4xl font-bold text-white mb-2">{party.name}</h1>
              <div
                className="inline-block px-4 py-1 rounded-full text-sm font-semibold text-white"
                style={{ backgroundColor: party.color }}
              >
                Elecciones {party.election_type}
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <User className="w-6 h-6 text-blue-400" />
                  Candidatos
                </h2>
                <div className="space-y-4">
                  <div className="bg-slate-700/50 rounded-xl p-4">
                    <p className="text-sm text-slate-400 mb-1">Candidato a Presidente</p>
                    <p className="text-xl font-bold text-white">{party.candidate_president}</p>
                  </div>
                  {party.candidate_vicepresident && (
                    <div className="bg-slate-700/50 rounded-xl p-4">
                      <p className="text-sm text-slate-400 mb-1">Candidato a Vicepresidente</p>
                      <p className="text-xl font-bold text-white">{party.candidate_vicepresident}</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Users className="w-6 h-6 text-purple-400" />
                  Regidores y Representantes
                </h2>
                <div className="space-y-3">
                  {party.representatives.map((rep, index) => (
                    <div key={index} className="bg-slate-700/50 rounded-xl p-4">
                      <p className="text-white font-semibold">{rep.name}</p>
                      <p className="text-sm text-slate-400">{rep.position}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6 text-green-400" />
                Propuestas Principales
              </h2>
              <div className="space-y-3">
                {party.proposals.map((proposal, index) => (
                  <div
                    key={index}
                    className="bg-slate-700/50 rounded-xl p-4 flex items-start gap-3 hover:bg-slate-700/70 transition-colors"
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white"
                      style={{ backgroundColor: party.color }}
                    >
                      {index + 1}
                    </div>
                    <p className="text-slate-200 leading-relaxed pt-1">{proposal}</p>
                  </div>
                ))}
              </div>
            </div>

            {hasVoted ? (
              <div className="bg-green-600/20 border-2 border-green-600 rounded-2xl p-8 text-center">
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">¡Voto Registrado Exitosamente!</h3>
                <p className="text-slate-300">
                  Su voto ha sido registrado de forma segura en el sistema electoral.
                </p>
              </div>
            ) : (
              <button
                onClick={() => onVote(party)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold py-6 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] shadow-lg flex items-center justify-center gap-3"
              >
                <CheckCircle className="w-6 h-6" />
                Confirmar mi voto por {party.name}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
