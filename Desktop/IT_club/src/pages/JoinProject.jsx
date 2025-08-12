import React, { useState } from "react";
import { db } from '@/firebase';
import { collection, addDoc, Timestamp } from "firebase/firestore";

const JoinProject = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    project: "",
    motivation: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const projects = [
    "Robotics Club",
    "Web Development Team",
    "AI & Machine Learning",
    "Environmental Tech",
    "Community Outreach",
  ];

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, "project_joins"), {
        fullName: formData.fullName,
        email: formData.email,
        project: formData.project,
        motivation: formData.motivation,
        submittedAt: Timestamp.now(),
      });

      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting join request:", error);
      alert("Sorry, something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto mt-16 p-8 bg-white rounded-lg shadow-lg dark:bg-gray-800">
        <h2 className="text-2xl font-bold mb-4 text-center text-brand-blue dark:text-brand-cyan">
          Thank you for joining!
        </h2>
        <p className="text-center text-gray-700 dark:text-gray-300">
          We have received your request to join the project. We will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto mt-16 p-8 bg-white rounded-lg shadow-lg dark:bg-gray-800">
      <h1 className="text-3xl font-bold mb-6 text-brand-blue dark:text-brand-cyan">
        Join a Project
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="fullName" className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">
            Full Name
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
          />
        </div>

        <div>
          <label htmlFor="email" className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
          />
        </div>

        <div>
          <label htmlFor="project" className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">
            Select Project
          </label>
          <select
            id="project"
            name="project"
            value={formData.project}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
          >
            <option value="" disabled>
              -- Choose a project --
            </option>
            {projects.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="motivation" className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">
            Why do you want to join this project?
          </label>
          <textarea
            id="motivation"
            name="motivation"
            value={formData.motivation}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
            placeholder="Share your motivation..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full font-bold py-3 rounded transition-colors text-white ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-brand-blue hover:bg-brand-cyan"
          }`}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default JoinProject;
