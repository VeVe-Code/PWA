import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function LoginPage() {
const navigate = useNavigate();
const { login } = useAuth();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");

const handleLogin = async (e) => {
e.preventDefault();
setError("");


try {
  await login(email, password);
  navigate("/");
} catch (err) {
  setError("Invalid email or password");
}


};

return ( <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4"> <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"> <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
Login to Your Account </h2>


    <form onSubmit={handleLogin} className="space-y-4">
      <input
        type="email"
        placeholder="Email"
        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
      >
        Login
      </button>
    </form>
  </div>
</div>


);
}
