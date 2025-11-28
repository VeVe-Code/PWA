import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PWAPrompt from 'react-ios-pwa-prompt'
import { makeServer } from "./mirage/server";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/login.jsx";
import AuthProvider from "./contexts/AuthContext";

if (process.env.NODE_ENV === "development") {
  makeServer();
}
const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
  children: [{ path: "/", element: <Home /> },
    { path: "/login", element: <Login /> }
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
      <PWAPrompt copyTitle='PWA'/>
    </AuthProvider>
  </StrictMode>
)

