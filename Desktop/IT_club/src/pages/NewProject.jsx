import React, { useEffect, useState } from "react";
import { db, auth } from "@/firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

const NewProject = () => {
  const navigate = useNavigate();

  const [userReady, setUserReady] = useState(false);
  const [owner, setOwner] = useState(null); // { uid, displayName, email }

  const [form, setForm] = useState({
    title: "",
    description: "",
    imageURL: "",
    tags: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // require authentication and populate owner info
  useEffect(() => {
    setUserReady(false);
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        // not logged in -> redirect to portal/login
        navigate("/portal");
        return;
      }
      setOwner({
        uid: user.uid,
        displayName: user.displayName || (user.email ? user.email.split("@")[0] : "Member"),
        email: user.email,
      });
      setUserReady(true);
    });

    return () => unsub();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.title.trim()) return "Project title is required.";
    if (!form.description.trim()) return "Project description is required.";
    // optional: validate image URL format
    if (form.imageURL && !/^https?:\/\/.+/.test(form.imageURL)) {
      return "Image URL must start with http:// or https://";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        imageURL: form.imageURL ? form.imageURL.trim() : null,
        tags: form.tags ? form.tags.split(",").map(t => t.trim()).filter(Boolean) : [],
        ownerId: owner.uid,
        ownerName: owner.displayName,
        createdAt: Timestamp.now(),
        status: "active", // other possibilities: 'archived', 'completed'
        members: [owner.uid], // owner automatically a member
      };

      const docRef = await addDoc(collection(db, "projects"), payload);

      // optional: you can notify user with the doc id
      console.log("Project created: ", docRef.id);

      // navigate back to dashboard or to the new project page
      navigate("/dashboard");
    } catch (err) {
      console.error("Failed to create project:", err);
      setError(err.message || "Failed to create project. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!userReady) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="animate-spin mr-2" />
        <span>Checking authentication...</span>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-12 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow">
      <h1 className="text-2xl font-semibold mb-4 text-brand-dark dark:text-gray-100">Create New Project</h1>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
        Start a new project to invite members and track progress. The project owner will be added automatically.
      </p>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Project Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Smart Waste Management"
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Short Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the project goals, tools, and expected outcomes..."
            rows={6}
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Image URL (optional)</label>
          <input
            name="imageURL"
            value={form.imageURL}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Tags (comma separated)</label>
          <input
            name="tags"
            value={form.tags}
            onChange={handleChange}
            placeholder="robotics, arduino, web"
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <Button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Project"}
          </Button>

          <Button variant="outline" type="button" onClick={() => navigate("/dashboard")}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default NewProject;
