import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { fetchProfile } from "../api/fetchapi";

/* =========================
   API FUNCTIONS
========================= */

// GET all forms
async function getEvaluationForms() {
  const res = await fetch("/api/evaluation-forms");
  if (!res.ok) throw new Error("Failed to fetch evaluation forms");
  return await res.json();
}

// POST create form (ADMIN / TEACHER only)
async function createEvaluationForm(data, userId) {
  const res = await fetch("/api/evaluation-forms", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mock-user": userId, // 🔐 send user id to backend
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Permission denied");
  }

  return await res.json();
}

// GET by id
async function getEvaluationFormById(id) {
  const res = await fetch(`/api/evaluation-forms/items/${id}`);
  if (!res.ok) throw new Error("Form not found");
  return await res.json();
}

// GET by type
async function getEvaluationFormsByType(type) {
  const res = await fetch(`/api/evaluation-forms/list/${type}`);
  if (!res.ok) throw new Error("Failed to fetch by type");
  return await res.json();
}

/* =========================
   DASHBOARD
========================= */

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [profile, setProfile] = useState(null);
  const [forms, setForms] = useState([]);
  const [error, setError] = useState("");

  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingForms, setLoadingForms] = useState(false);

  // create form state
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");

  /* =========================
     LOAD DATA
  ========================= */

  useEffect(() => {
    if (!user) return;

    setLoadingProfile(true);
    fetchProfile(user.id)
      .then(setProfile)
      .catch(err => setError(err.message))
      .finally(() => setLoadingProfile(false));

    loadAllForms();
  }, [user]);

  async function loadAllForms() {
    setLoadingForms(true);
    try {
      const data = await getEvaluationForms();
      setForms(data.evaluationForms || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingForms(false);
    }
  }

  /* =========================
     ACTIONS
  ========================= */

  async function handleCreate() {
    // 🔐 ROLE CHECK (Frontend)
    if (user.role !== "admin" && user.role !== "teacher") {
      return setError("Only admin or teacher can create evaluation forms");
    }

    if (!title || !type) {
      return setError("Title and type required");
    }

    try {
      const newForm = await createEvaluationForm(
        { title, type },
        user.id
      );

      setForms(prev => [...prev, newForm]);
      setTitle("");
      setType("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function filterByType(t) {
    try {
      const list = await getEvaluationFormsByType(t);
      setForms(list);
    } catch (err) {
      setError(err.message);
    }
  }

  async function viewById(id) {
    try {
      const form = await getEvaluationFormById(id);
      alert(JSON.stringify(form, null, 2));
    } catch (err) {
      setError(err.message);
    }
  }

  if (!user) {
    return (
      <p className="text-center mt-10 text-red-500">
        Please log in first.
      </p>
    );
  }

  /* =========================
     UI
  ========================= */

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">
          Welcome, {user.name} ({user.role})
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* PROFILE */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="font-semibold mb-2">Profile</h2>
        {loadingProfile ? (
          <p>Loading...</p>
        ) : profile ? (
          <pre className="bg-gray-100 p-3 rounded text-sm">
            {JSON.stringify(profile, null, 2)}
          </pre>
        ) : (
          <p>No profile</p>
        )}
      </div>

      {/* CREATE FORM (ADMIN / TEACHER ONLY) */}
      {(user.role === "admin" || user.role === "teacher") && (
        <div className="bg-white p-6 rounded shadow mb-6">
          <h2 className="font-semibold mb-3">
            Create Evaluation Form
          </h2>

          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Title"
            className="border p-2 w-full mb-2 rounded"
          />

          <input
            value={type}
            onChange={e => setType(e.target.value)}
            placeholder="Type (teacher / student)"
            className="border p-2 w-full mb-2 rounded"
          />

          <button
            onClick={handleCreate}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Create
          </button>
        </div>
      )}

      {/* FILTER */}
      <div className="mb-4">
        <button
          onClick={loadAllForms}
          className="mr-2 bg-gray-300 px-3 py-1 rounded"
        >
          All
        </button>
        <button
          onClick={() => filterByType("teacher")}
          className="mr-2 bg-gray-300 px-3 py-1 rounded"
        >
          Teacher
        </button>
        <button
          onClick={() => filterByType("student")}
          className="bg-gray-300 px-3 py-1 rounded"
        >
          Student
        </button>
      </div>

      {/* FORMS LIST */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="font-semibold mb-3">Evaluation Forms</h2>

        {loadingForms ? (
          <p>Loading...</p>
        ) : forms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {forms.map(f => (
              <div
                key={f.id}
                className="border p-4 rounded bg-gray-50 hover:shadow"
              >
                <h3 className="font-bold">{f.title}</h3>
                <p className="text-sm text-gray-500">
                  Type: {f.type}
                </p>

                <button
                  onClick={() => viewById(f.id)}
                  className="mt-2 text-blue-500 text-sm"
                >
                  View by ID
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p>No forms found</p>
        )}
      </div>

      {error && (
        <p className="text-red-500 mt-4">{error}</p>
      )}
    </div>
  );
}

