import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Home,
  BookOpen,
  User,
  Mail,
  Info,
} from "lucide-react";

function AdminNav() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // ✅ SAFE user loading
  let user = null;
  try {
    const raw = localStorage.getItem("user");
    user = raw ? JSON.parse(raw) : null;
  } catch {
    user = null;
  }

  const role = user?.role;

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // ✅ MENU SEPARATED BY ROLE
  const menuByRole = {
    admin: [
      { name: "Dashboard", to: "/admin/orders", icon: <Home className="w-5 h-5" /> },
      { name: "Student List", to: "/Studentlist", icon: <BookOpen className="w-5 h-5" /> },
      { name: "User List", to: "/Users", icon: <User className="w-5 h-5" /> },
      { name: "Assessment", to: "/assessment", icon: <BookOpen className="w-5 h-5" /> },
      { name: "Courses", to: "/Courses", icon: <BookOpen className="w-5 h-5" /> },
      { name: "Scores", to: "/scores", icon: <BookOpen className="w-5 h-5" /> },
      { name: "News", to: "/News", icon: <Info className="w-5 h-5" /> },
      { name: "Banner", to: "/banner", icon: <Info className="w-5 h-5" /> },
      { name: "Orders", to: "/orderlist", icon: <Info className="w-5 h-5" /> },
      { name: "Admin Leave", to: "/Adminleave", icon: <Info className="w-5 h-5" /> },
      { name: "Notifications", to: "/Noti", icon: <Mail className="w-5 h-5" /> },
      { name: "Chat", to: "/Chat", icon: <Mail className="w-5 h-5" /> },
         { name: "Evaluation", to: "/evaluation", icon: <Info className="w-5 h-5" /> },
       { name: "Medical Record", to: "/MedicalRecord", icon: <Info className="w-5 h-5" /> },
    ],

    teacher: [
      { name: "Dashboard", to: "/dashboard", icon: <Home className="w-5 h-5" /> },
      { name: "Student List", to: "/Studentlist", icon: <BookOpen className="w-5 h-5" /> },
      { name: "Assessment", to: "/assessment", icon: <BookOpen className="w-5 h-5" /> },
      { name: "Courses", to: "/Courses", icon: <BookOpen className="w-5 h-5" /> },
      { name: "Scores", to: "/scores", icon: <BookOpen className="w-5 h-5" /> },
      { name: "Teacher Leave", to: "/Teacherleave", icon: <Info className="w-5 h-5" /> },
      { name: "Evaluation", to: "/evaluation", icon: <Info className="w-5 h-5" /> },
      { name: "Notifications", to: "/Noti", icon: <Mail className="w-5 h-5" /> },
      { name: "Chat", to: "/Chat", icon: <Mail className="w-5 h-5" /> },
         { name: "Evaluation", to: "/evaluation", icon: <Info className="w-5 h-5" /> },
       { name: "Medical Record", to: "/MedicalRecord", icon: <Info className="w-5 h-5" /> },
      
    ],

    student: [
      { name: "Dashboard", to: "/dashboard", icon: <Home className="w-5 h-5" /> },
      { name: "Assessment", to: "/assessment", icon: <BookOpen className="w-5 h-5" /> },
      { name: "Courses", to: "/Courses", icon: <BookOpen className="w-5 h-5" /> },
      { name: "Scores", to: "/scores", icon: <BookOpen className="w-5 h-5" /> },
      { name: "Student Profile", to: "/StudentProfile", icon: <User className="w-5 h-5" /> },
      { name: "Medical Record", to: "/MedicalRecord", icon: <Info className="w-5 h-5" /> },
      { name: "Student Leave", to: "/Studentleave", icon: <Info className="w-5 h-5" /> },
      { name: "Evaluation", to: "/evaluation", icon: <Info className="w-5 h-5" /> },
      { name: "Notifications", to: "/Noti", icon: <Mail className="w-5 h-5" /> },
      { name: "Chat", to: "/Chat", icon: <Mail className="w-5 h-5" /> },
    ],
  };

  const menuItems = menuByRole[role] || [];

  return (
    <>
      {/* Mobile Header */}
      <div className="fixed md:hidden top-0 left-0 w-full bg-gray-800 text-white z-50 flex items-center justify-between px-4 py-3 shadow-md">
        <span className="font-bold text-lg">Admin Panel</span>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-md bg-gray-700 hover:bg-gray-600 transition"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full w-64 bg-gray-900 text-white z-50
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <nav className="mt-16 md:mt-0 p-4 flex flex-col">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.to}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition text-gray-300 hover:text-white mb-2"
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button
            onClick={logout}
            className="w-full bg-red-600 hover:bg-red-700 py-2 rounded-lg font-medium"
          >
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default AdminNav;
