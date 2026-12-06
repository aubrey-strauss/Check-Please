// Recycled from dynamic-routing context/AuthContext.jsx: createContext, AuthProvider,
// login, logout, the Provider return and the useAuth hook
// New: shares the logged-in user and token (the lab only had isAuthenticated true/false)
import { createContext, useState, useContext } from "react";

// Recycled from dynamic-routing: create the context (the empty "shared box")
const AuthContext = createContext(null);

// Recycled from dynamic-routing: the Provider holds the login state and shares it
export function AuthProvider({ children }) {
  // New: start from localStorage so a page refresh keeps the user logged in
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  // Recycled from dynamic-routing: login function
  // New: save the token and user after a successful login or register
  function login(newToken, newUser) {
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  }

  // Recycled from dynamic-routing: logout function
  // New: remove the token and user from localStorage and state
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  }

  // Recycled from dynamic-routing: every component inside the Provider can use these values
  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Recycled from dynamic-routing: custom hook, any component can call useAuth()
export function useAuth() {
  return useContext(AuthContext);
}
