import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function UserProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    fetch("/api/profile", {
      headers: { "x-mock-user": user.id },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setProfile)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return <CenteredText text="Loading user info..." />;
  if (loading) return <CenteredText text="Loading profile..." />;
  if (error) return <CenteredText text={error} error />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex justify-center items-start pt-24 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border">
        {/* Header */}
        <div className="px-8 py-6 border-b">
          <h1 className="text-2xl font-semibold text-gray-800">
            My Profile
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Personal information & details
          </p>
        </div>

        {/* Content */}
        <div className="px-8 py-6 space-y-5">
          <ProfileRow
            label="Name"
            value={profile.preferredDisplayName || profile.name}
          />
          <ProfileRow
            label="Bio"
            value={profile.bio || "No bio provided"}
            muted={!profile.bio}
          />
          <ProfileRow
            label="User ID"
            value={profile.userId}
            mono
          />
        </div>
      </div>
    </div>
  );
}

/* -------- Small UI helpers -------- */

function ProfileRow({ label, value, muted, mono }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">
        {label}
      </p>
      <p
        className={`text-sm ${
          muted ? "text-gray-400 italic" : "text-gray-800"
        } ${mono ? "font-mono" : ""}`}
      >
        {value}
      </p>
    </div>
  );
}

function CenteredText({ text, error }) {
  return (
    <div
      className={`min-h-screen flex items-center justify-center text-sm ${
        error ? "text-red-600" : "text-gray-500"
      }`}
    >
      {text}
    </div>
  );
}
