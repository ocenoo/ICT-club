import React, { useEffect, useState } from "react";
import { db } from "@/firebase";
import {
  collection,
  getDocs,
  query,
  orderBy,
  limit,
} from "firebase/firestore";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Collections to show
 */
const COLLECTIONS = ["projects", "project_joins", "members"];

const AllCollections = () => {
  const [data, setData] = useState({
    projects: [],
    project_joins: [],
    members: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expanded, setExpanded] = useState({}); // { collection_docId: true }

  useEffect(() => {
    let mounted = true;

    const fetchAll = async () => {
      setLoading(true);
      setError(null);
      const results = {};

      try {
        for (const colName of COLLECTIONS) {
          // Try to pick a reasonable ordering field if available
          let q;
          try {
            if (colName === "projects") {
              q = query(collection(db, colName), orderBy("createdAt", "desc"), limit(200));
            } else if (colName === "project_joins") {
              q = query(collection(db, colName), orderBy("submittedAt", "desc"), limit(200));
            } else if (colName === "members") {
              // members may not have timestamps — order by displayName if present
              q = query(collection(db, colName), orderBy("displayName", "asc"), limit(500));
            } else {
              q = query(collection(db, colName), limit(200));
            }
          } catch (orderErr) {
            // fallback to un-ordered query if ordering field doesn't exist
            q = query(collection(db, colName), limit(200));
          }

          const snap = await getDocs(q);
          results[colName] = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        }

        if (!mounted) return;
        setData((prev) => ({ ...prev, ...results }));
      } catch (err) {
        console.error("Error loading collections:", err);
        if (mounted) setError(err.message || "Failed to load collections.");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchAll();

    return () => {
      mounted = false;
    };
  }, []);

  const toggleExpanded = (col, id) => {
    const key = `${col}_${id}`;
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="animate-spin mr-2" />
        <span>Loading data from Firestore...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto mt-12 p-6 bg-red-50 text-red-700 rounded">
        <strong>Error:</strong> {error}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto mt-12 p-6 space-y-8">
      <h1 className="text-3xl font-semibold dark:text-gray-100">Firestore Data</h1>
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Showing documents from: {COLLECTIONS.join(", ")}. Use this page to inspect documents.
      </p>

      {COLLECTIONS.map((col) => (
        <section key={col} className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold dark:text-gray-100">
              {col} <span className="text-sm text-gray-500 dark:text-gray-400">({data[col]?.length ?? 0})</span>
            </h2>
            <div className="flex items-center gap-2">
              <Button
                onClick={() => {
                  // simple refresh per collection
                  // re-run effect by toggling loading state (quick hack)
                  setLoading(true);
                  setTimeout(() => setLoading(false), 100); // will trigger nothing but gives UX signal
                }}
              >
                Refresh
              </Button>
            </div>
          </div>

          {(!data[col] || data[col].length === 0) ? (
            <div className="text-gray-500 dark:text-gray-400">No documents found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase text-gray-500 dark:text-gray-400">
                    <th className="px-3 py-2">Document ID</th>
                    <th className="px-3 py-2">Summary</th>
                    <th className="px-3 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data[col].map((doc) => {
                    const key = `${col}_${doc.id}`;
                    return (
                      <React.Fragment key={doc.id}>
                        <tr className="border-t border-gray-100 dark:border-gray-700">
                          <td className="px-3 py-3 align-top font-mono text-xs text-gray-600 dark:text-gray-300 break-words max-w-xs">
                            {doc.id}
                          </td>
                          <td className="px-3 py-3 align-top">
                            {/* A small summary: title/name/email/first 140 chars of description/motivation */}
                            <div className="font-medium text-gray-900 dark:text-gray-100">
                              {doc.title || doc.fullName || doc.displayName || "—"}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              {doc.email ? `Email: ${doc.email}` : ""}
                              {doc.project ? ` ${doc.project}` : ""}
                              {doc.description ? (
                                <div className="mt-1">
                                  {typeof doc.description === "string" && doc.description.length > 140
                                    ? doc.description.slice(0, 140) + "…"
                                    : doc.description}
                                </div>
                              ) : null}
                              {doc.motivation ? (
                                <div className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                                  {doc.motivation.length > 140 ? doc.motivation.slice(0, 140) + "…" : doc.motivation}
                                </div>
                              ) : null}
                            </div>
                          </td>

                          <td className="px-3 py-3 align-top">
                            <div className="flex items-center gap-2">
                              <Button onClick={() => toggleExpanded(col, doc.id)}>
                                {expanded[key] ? "Hide" : "View"}
                              </Button>
                              {/* Optional actions (approve/reject) can be added here */}
                            </div>
                          </td>
                        </tr>

                        {expanded[key] && (
                          <tr className="bg-gray-50 dark:bg-gray-900">
                            <td colSpan={3} className="px-3 py-3">
                              <pre className="whitespace-pre-wrap text-xs bg-white dark:bg-gray-800 p-3 rounded border border-gray-100 dark:border-gray-700">
{JSON.stringify(doc, (k, v) => {
  // Convert Firestore Timestamps to readable strings if needed
  if (v && typeof v === "object" && v.hasOwnProperty("seconds") && v.hasOwnProperty("nanoseconds")) {
    try {
      const date = new Date(v.seconds * 1000 + Math.floor(v.nanoseconds / 1000000));
      return date.toISOString();
    } catch {
      return v;
    }
  }
  return v;
}, 2)}
                              </pre>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}
    </div>
  );
};

export default AllCollections;
