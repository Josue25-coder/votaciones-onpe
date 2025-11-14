import { useState } from "react";

interface LoginScreenProps {
  onLogin: (dni: string, fullName: string) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [dni, setDni] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Lista de DNI
  const validUsers: Record<string, string> = {
    "61104998": "Josue Elias Chapoñan Condori",
    "60803030": "Sebastian Pillaca Perez",
    "74906181": "Adrian Isidro Isidro",
    "75200876": "Jose Rodriguez Tello",
    "60872448": "Erick Garcia ",
  };

  const handleLogin = () => {
    setError("");

    if (dni.length !== 8 || !/^\d+$/.test(dni)) {
      setError(" Ingrese un DNI válido de 8 dígitos numéricos.");
      return;
    }

    // Validación de usuarios permitidos
    if (!validUsers[dni]) {
      setError(" El DNI ingresado no está autorizado para acceder al sistema.");
      return;
    }

    // 🔹 Simular carga
    setLoading(true);
    setTimeout(() => {
      const fullName = validUsers[dni];
      onLogin(dni, fullName);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex h-screen w-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 overflow-hidden relative text-gray-900">
      {/* Círculos decorativos */}
      <div className="absolute top-[-4rem] left-[-4rem] w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-4rem] right-[-4rem] w-[28rem] h-[28rem] bg-red-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>

      {/* Contenedor principal */}
      <div className="z-10 flex w-full max-w-6xl mx-auto items-center justify-between px-10">
        {/* Información institucional */}
        <div className="text-white w-1/2 space-y-8">
          <div className="flex items-center gap-4 animate-fadeIn">
            <img
              src="/logo-onpe.png"
              alt="Logo ONPE"
              className="h-16 drop-shadow-lg"
            />
            <div>
              <h1 className="text-4xl font-extrabold tracking-wide">
                Oficina Nacional
                <br />
                de Procesos Electorales
              </h1>
              <p className="text-blue-200 text-lg mt-2">República del Perú</p>
            </div>
          </div>

          <h2 className="text-5xl font-extrabold leading-tight drop-shadow-sm animate-slideUp">
            Sistema de{" "}
            <span className="text-red-400">Votación Digital</span>
          </h2>

          <p className="text-blue-100 text-lg leading-relaxed max-w-md animate-fadeIn delay-300">
            Bienvenido al sistema electrónico de sufragio simulado. <br />
            Solo los usuarios autorizados pueden acceder.
          </p>

          <div className="h-[2px] w-40 bg-gradient-to-r from-blue-400 to-red-400 rounded-full mt-6 animate-grow"></div>
        </div>

        {/* Formulario */}
        <div className="relative w-1/2 flex justify-center">
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-10 w-full max-w-md border-t-8 border-blue-700 transform transition duration-300 hover:scale-[1.03] hover:shadow-blue-400/40 animate-slideUp">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="h-14 w-14 bg-blue-700 rounded-full flex items-center justify-center shadow-lg animate-bounce-slow">
                  <span className="text-white text-2xl font-bold">V</span>
                </div>
              </div>
              <h2 className="text-3xl font-extrabold text-blue-800">
                Inicie sesión
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Ingrese su DNI autorizado para continuar
              </p>
            </div>

            {/* Campo DNI */}
            <div className="text-left">
              <label
                htmlFor="dni"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Número de Documento (DNI)
              </label>
              <div className="relative">
                <input
                  id="dni"
                  type="text"
                  value={dni}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").slice(0, 8);
                    setDni(value);
                    if (error) setError("");
                  }}
                  placeholder="Ingrese su DNI"
                  className={`w-full pl-4 pr-4 py-3 text-lg border rounded-xl shadow-sm focus:outline-none focus:ring-2 transition-all ${
                    error
                      ? "border-red-500 ring-red-400"
                      : "border-gray-300 focus:border-blue-600 focus:ring-blue-400"
                  }`}
                />
              </div>
              {error && (
                <p className="text-red-600 mt-2 text-sm font-medium">
                  {error}
                </p>
              )}
            </div>

            {/* Botón */}
            <button
              onClick={handleLogin}
              disabled={loading}
              className={`mt-8 w-full font-bold text-lg py-3 rounded-xl transition-all duration-300 transform ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-700 hover:bg-blue-800 hover:scale-[1.03] text-white shadow-lg shadow-blue-400/40"
              }`}
            >
              {loading ? "Verificando..." : "INGRESAR AL SISTEMA"}
            </button>

            <footer className="mt-10 text-gray-500 text-xs border-t pt-4 text-center">
              © 2025 Oficina Nacional de Procesos Electorales - ONPE
              <br />
              Sistema de votación electrónica simulado
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
