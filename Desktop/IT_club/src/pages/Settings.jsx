import React, { useState, useEffect } from "react";
import { auth } from "@/firebase";
import {
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
  deleteUser,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

const Settings = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [passwordResetSent, setPasswordResetSent] = useState(false);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate("/portal");
        return;
      }
      setDisplayName(user.displayName || "");
      setEmail(user.email || "");
      setLoading(false);
    });
    return () => unsub();
  }, [navigate]);

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      await updateProfile(auth.currentUser, { displayName });
      alert("Settings updated!");
    } catch (err) {
      setError(err.message || "Failed to update settings");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordReset = async () => {
    setError(null);
    setPasswordResetSent(false);
    try {
      await sendPasswordResetEmail(auth, email);
      setPasswordResetSent(true);
    } catch (err) {
      setError(err.message || "Failed to send password reset");
    }
  };

  const handleDeleteAccount = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete your account? This cannot be undone."
      )
    )
      return;
    try {
      await deleteUser(auth.currentUser);
      navigate("/");
    } catch (err) {
      setError(err.message || "Failed to delete account");
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="animate-spin mr-2" /> Loading settings...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-2xl shadow mt-10 space-y-10">
      <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">
        Settings
      </h1>

      {/* Account */}
      <section>
        <h2 className="text-xl font-medium mb-4 text-gray-800 dark:text-gray-200">
          Account
        </h2>
        <div className="mb-4">
          <label className="block text-gray-600 dark:text-gray-300 mb-1">
            Display Name
          </label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full p-3 border rounded-md bg-white dark:bg-gray-700 dark:text-white"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-600 dark:text-gray-300 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            disabled
            className="w-full p-3 border rounded-md bg-gray-100 dark:bg-gray-600 cursor-not-allowed"
          />
        </div>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </section>

      {/* Security */}
      <section>
        <h2 className="text-xl font-medium mb-4 text-gray-800 dark:text-gray-200">
          Security
        </h2>
        <Button
          variant="outline"
          onClick={handlePasswordReset}
          disabled={!email}
        >
          Send Password Reset Email
        </Button>
        {passwordResetSent && (
          <p className="mt-2 text-green-600">Password reset email sent!</p>
        )}
      </section>

      {/* Preferences */}
      <section>
        <h2 className="text-xl font-medium mb-4 text-gray-800 dark:text-gray-200">
          Preferences
        </h2>
        <div className="flex items-center gap-4">
          <span className="text-gray-700 dark:text-gray-300">
            Theme: {theme === "light" ? "Light" : "Dark"}
          </span>
          <Button onClick={toggleTheme}>
            Switch to {theme === "light" ? "Dark" : "Light"} Mode
          </Button>
        </div>
      </section>

      {/* Danger Zone */}
      <section className="border-t pt-6">
        <h2 className="text-xl font-medium mb-4 text-red-600">Danger Zone</h2>
        <Button variant="destructive" onClick={handleDeleteAccount}>
          Delete Account
        </Button>
      </section>

      {error && <p className="text-red-600">{error}</p>}
    </div>
  );
};

export default Settings;
