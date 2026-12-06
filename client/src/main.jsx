import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// Recycled from dynamic-routing main.jsx: BrowserRouter watches the address bar
// and tells React which page to show for each URL
import { BrowserRouter } from "react-router-dom";
// Recycled from dynamic-routing: AuthProvider shares login state with the whole app
import { AuthProvider } from "./context/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Recycled from dynamic-routing: App goes inside BrowserRouter */}
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
