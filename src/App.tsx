import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginScreen from "./components/LoginScreen";
import VotingScreen from "./components/Votos";
import Ranking from "./components/Ranking";
import Statistics from "./components/estadisticas";
import TutorialModal from "./components/Tutorial";  

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [voterDni, setVoterDni] = useState("");
  const [voterName, setVoterName] = useState("");
  const [voterId, setVoterId] = useState("");
  const [loading, setLoading] = useState(true);
  const [showTutorial, setShowTutorial] = useState(false);  

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = () => {
    const sessionData = sessionStorage.getItem("voter_session");
    if (sessionData) {
      const { dni, name, id } = JSON.parse(sessionData);
      setVoterDni(dni);
      setVoterName(name);
      setVoterId(id);
      setIsLoggedIn(true);
      
      // ← NUEVO BLOQUE
      const hasSeenTutorial = localStorage.getItem("has_seen_tutorial");
      if (!hasSeenTutorial) {
        setShowTutorial(true);
      }
    }
    setLoading(false);
  };

  const handleLogin = (dni: string, fullName: string) => {
    setLoading(true);
    const id = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    setVoterDni(dni);
    setVoterName(fullName);
    setVoterId(id);
    setIsLoggedIn(true);

    sessionStorage.setItem(
      "voter_session",
      JSON.stringify({ dni, name: fullName, id })
    );

    // ← NUEVO BLOQUE
    const hasSeenTutorial = localStorage.getItem("has_seen_tutorial");
    if (!hasSeenTutorial) {
      setShowTutorial(true);
    }

    setLoading(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setVoterDni("");
    setVoterName("");
    setVoterId("");
    sessionStorage.removeItem("voter_session");
  };

  // ← NUEVA FUNCIÓN
  const handleCloseTutorial = () => {
    setShowTutorial(false);
    localStorage.setItem("has_seen_tutorial", "true");
  };

  // Pantalla de carga (spinner)
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-white/30 border-t-blue-400 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <Router>
      {showTutorial && <TutorialModal onClose={handleCloseTutorial} />}  {/* ← NUEVA LÍNEA */}
      <Routes>
        {/* Ruta de Login */}
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Navigate to="/votacion" replace />
            ) : (
              <LoginScreen onLogin={handleLogin} />
            )
          }
        />

        {/* Ruta de votación */}
        <Route
          path="/votacion"
          element={
            isLoggedIn ? (
              <VotingScreen
                voterName={voterName}
                voterDni={voterDni}
                voterId={voterId}
                onLogout={handleLogout}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* Ruta del ranking */}
        <Route
          path="/ranking"
          element={
            isLoggedIn ? <Ranking /> : <Navigate to="/" replace />
          }
        />

        {/* Ruta de estadísticas */}
        <Route
          path="/estadisticas"
          element={
            isLoggedIn ? <Statistics /> : <Navigate to="/" replace />
          }
        />

        {/* Cualquier otra ruta redirige según estado */}
        <Route
          path="*"
          element={<Navigate to={isLoggedIn ? "/votacion" : "/"} replace />}
        />
      </Routes>
    </Router>
  );
}

export default App;