import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import PWAPrompt from 'react-ios-pwa-prompt';

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import Home from "./pages/Home.jsx";
import Login from "./pages/login.jsx";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import Userpf from "./pages/userpf.jsx";
import Mystudent from './pages/mystudents.jsx';
import Assessment from './pages/assessment.jsx';
import AssessmentCreate from './pages/assessmentcreate.jsx';
import StudentsList from './pages/Studentlist.jsx';

// 🚀 Load MirageJS only when needed
if (import.meta.env.DEV || import.meta.env.VITE_MOCK === "true") {
  import("./mirage/server").then(({ makeServer }) => {
    makeServer(); // Start MirageJS backend
  });
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/studentlist", element: <StudentsList /> },
      { path: "/mystudents", element: <Mystudent /> },
      { path: "/assessment", element: <Assessment /> },
      { path: "/CreateAssessment", element: <AssessmentCreate /> },
      { path: "/pf", element: <Userpf /> }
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
);
