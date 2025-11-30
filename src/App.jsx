import React from "react";
import { Outlet } from "react-router-dom";
import Nav from "./components/sidebar.jsx";

function App() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">

      {/* Sidebar */}
      <div className="w-full md:w-64 flex-shrink-0 bg-white shadow-md">
        <Nav />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-8">
        <Outlet />
      </div>
    </div>
  );
}

export default App;
