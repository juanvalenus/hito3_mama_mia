// components/Login.jsx
import { useEffect, useState } from "react";

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Todos los campos son obligatorios.");
      setMessageType("error");
      return;
    }

    if (password.length < 6) {
      setMessage("La contraseña debe tener al menos 6 caracteres.");
      setMessageType("error");
      return;
    }

    const mockUserEmail = "usuario@ejemplo.com";
    const mockUserPassword = "password123";

    if (email === mockUserEmail && password === mockUserPassword) {
      setMessage("¡Inicio de sesión exitoso! 👋");
      setMessageType("success");
      onLoginSuccess();
    } else {
      setMessage("Credenciales incorrectas.");
      setMessageType("error");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl max-w-md w-full border border-gray-200">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Iniciar Sesión</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          {message && (
            <div className={`rounded-md p-3 text-sm text-center ${messageType === 'success' ? 'bg-success text-white' : 'bg-danger text-white'}`}>
              {message}
            </div>
          )}

          <button type="submit" className="btn btn-success w-100">Iniciar Sesión</button>
        </form>
      </div>
    </div>
  );
};

export default Login;

