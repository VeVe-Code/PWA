import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function Login() {
const navigate = useNavigate(); // <-- correct place

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const onSubmit = async (e) => {
e.preventDefault();
setLoading(true);
setError("");


try {
  const res = await axios.post("/api/auth/login", {
    email,
    password,
  });

  console.log("Login success:", res.data);

  // Redirect based on role
  if (res.data?.user?.role === "admin") {
    navigate("/");
  } else {
    navigate("/");
  }

} catch (err) {
  setError(err.response?.data?.message || "Login failed");
}

setLoading(false);


};

return ( <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6"> <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-6"> <h2 className="text-2xl font-bold text-center mb-6">Sign In</h2>

```
    {error && (
      <div className="mb-4 bg-red-100 text-red-600 text-sm px-4 py-2 rounded">
        {error}
      </div>
    )}

    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
          placeholder="example@mail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Password</label>
        <input
          type="password"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
          placeholder="•••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg transition"
      >
        {loading ? "Signing in..." : "Login"}
      </button>
    </form>
  </div>
</div>


);
}
