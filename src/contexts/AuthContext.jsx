import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
// ✅ SAFE localStorage parse (no crash)

const [user, setUser] = useState(() => {
  const saved = localStorage.getItem("user");
  if (!saved || saved === "undefined") return null; // ✅ handle "undefined" string
  try {
    return JSON.parse(saved);
  } catch {
    return null;
  }
});

// ✅ Login function
const login = async (email, password) => {
  const res = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Login failed");
  }

  const loggedInUser = {
    id: data.user.id,
    ...data.user,
  };

  setUser(loggedInUser);
  localStorage.setItem("user", JSON.stringify(loggedInUser)); // ✅ VERY IMPORTANT
};


// ✅ Logout function
const logout = () => {
setUser(null);
localStorage.removeItem("user");
};

return (
<AuthContext.Provider value={{ user, login, logout }}>
{children}
</AuthContext.Provider>
);
};

// Export hook
export const useAuth = () => useContext(AuthContext);
