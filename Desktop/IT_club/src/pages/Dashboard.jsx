import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Users,
  Calendar,
  Newspaper,
  Box,
  LogOut,
  Settings,
  Home,
  Loader2,
} from "lucide-react";
import { auth } from "@/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

const statVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.08, type: "spring", stiffness: 120, damping: 16 },
  }),
  hover: { scale: 1.02, y: -4, transition: { type: "spring", stiffness: 300 } },
};

const cardVariants = {
  offscreen: { opacity: 0, y: 30 },
  onscreen: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.45, ease: "easeOut" },
  }),
  hover: { scale: 1.02, boxShadow: "0 8px 30px rgba(2,6,23,0.12)" },
};

const StatCard = ({ icon: Icon, label, value, index }) => (
  <motion.div
    custom={index}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.6 }}
    whileHover="hover"
    variants={statVariants}
    className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4"
  >
    <div className="p-3 bg-gray-100 rounded-lg">
      <Icon className="w-6 h-6 text-brand-dark" />
    </div>
    <div>
      <div className="text-xs text-gray-500">{label}</div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  </motion.div>
);

const NewsCard = ({ item, index }) => (
  <motion.article
    className="flex gap-4 p-4 rounded-lg bg-white hover:shadow-md"
    initial="offscreen"
    whileInView="onscreen"
    viewport={{ once: true, amount: 0.5 }}
    whileHover="hover"
    custom={index}
    variants={cardVariants}
  >
    <div className="w-28 h-20 bg-gray-100 rounded overflow-hidden flex-shrink-0 flex items-center justify-center text-sm text-gray-400">
      {item.image ? (
        <img src={item.image} alt={item.alt} className="w-full h-full object-cover" />
      ) : (
        "No image"
      )}
    </div>

    <div className="flex-1">
      <h3 className="font-semibold text-base">{item.title}</h3>
      <p className="text-sm text-gray-600 mt-1">{item.excerpt}</p>
      <div className="text-xs text-gray-400 mt-2">{item.date ?? ""}</div>
    </div>
  </motion.article>
);

const Dashboard = () => {
  const [member, setMember] = useState(null);
  const [authResolving, setAuthResolving] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setAuthResolving(true);
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setMember(null);
        setAuthResolving(false);
        navigate("/portal", { replace: true });
        return;
      }

      setMember({
        fullName: user.displayName || (user.email ? user.email.split("@")[0] : "Member"),
        email: user.email,
        memberCount: 34,
        eventsCount: 2,
        newsCount: 6,
        resourcesCount: 12,
        recentActivity: [
          { text: "Joined Robotics Club", date: "2025-07-12" },
          { text: "Submitted project: Smart Bin", date: "2025-06-30" },
          { text: "Attended: Jinja Tech Fair", date: "2025-05-22" },
        ],
        news: [
          { title: "National ICT Win!", excerpt: "Our club brought home the first prize...", date: "2025-07-21", image: null },
          { title: "Jinja Tech Fair Success", excerpt: "We showcased our projects to the community...", date: "2025-06-10", image: null },
        ],
      });

      setAuthResolving(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/portal", { replace: true });
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  if (authResolving) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="animate-spin mr-2" />
        <span className="text-gray-600">Checking authentication...</span>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="mb-4">You are not signed in.</p>
          <Button onClick={() => navigate("/portal")}>Go to login</Button>
        </div>
      </div>
    );
  }

  const stats = [
    { icon: Users, label: "Members", value: member?.memberCount ?? "—" },
    { icon: Calendar, label: "Events", value: member?.eventsCount ?? "—" },
    { icon: Newspaper, label: "News", value: member?.newsCount ?? "—" },
    { icon: Box, label: "Resources", value: member?.resourcesCount ?? "—" },
  ];

  const quickLinks = [
    { to: "/dashboard/resources", label: "Resources", icon: Box },
    { to: "/dashboard/events", label: "Events", icon: Calendar },
    { to: "/dashboard/news", label: "News", icon: Newspaper },
    { to: "/dashboard/settings", label: "Settings", icon: Settings },
  ];

  const recentActivity = member?.recentActivity ?? [];
  const latestNews = member?.news ?? [];

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <div className="sticky top-6 space-y-6">
            <div className="bg-white rounded-2xl p-4 shadow">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-700">
                  {member?.fullName?.split(" ").map((n) => n[0]).slice(0, 2).join("") || "M"}
                </div>
                <div className="text-left">
                  <div className="font-semibold">{member?.fullName || "Member"}</div>
                  <div className="text-xs text-gray-500">{member?.email}</div>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <Button onClick={() => navigate("/dashboard/profile")}>Profile</Button>
                <Button variant="outline" onClick={() => navigate("/dashboard/join")}>Join a Project</Button>
              </div>
            </div>

            <nav className="bg-white rounded-2xl p-4 shadow">
              <ul className="space-y-2">
                <li>
                  <Link to="/dashboard" className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                    <Home className="w-5 h-5" /> Dashboard
                  </Link>
                </li>
                {quickLinks.map((q, i) => (
                  <li key={i}>
                    <Link to={q.to} className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                      <q.icon className="w-5 h-5" /> {q.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button onClick={handleLogout} className="flex items-center gap-3 p-2 rounded w-full hover:bg-gray-50">
                    <LogOut className="w-5 h-5" /> Logout
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </aside>

        {/* Main */}
        <main className="lg:col-span-9 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Welcome back, {member?.fullName?.split(" ")[0] ?? "Member"} 👋</h1>
              <p className="text-sm text-gray-500">Here's what's happening in the club.</p>
            </div>

            <div className="flex items-center gap-3">
              <Button onClick={() => navigate("/dashboard/new")}>Create New</Button>
              <Button onClick={() => navigate("/dashboard/all-data")}>View All Collections</Button>
              <Button variant="ghost" onClick={() => navigate("/dashboard/notifications")}>Notifications</Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <StatCard key={i} icon={s.icon} label={s.label} value={s.value} index={i} />
            ))}
          </div>

          {/* Grid: news + activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* News / Highlights */}
            <section className="lg:col-span-2 bg-white rounded-2xl shadow p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold">Latest News</h2>
                <Link to="/dashboard/news" className="text-sm text-brand-blue">See all</Link>
              </div>

              <div className="space-y-3">
                {latestNews.length > 0 ? (
                  latestNews.map((n, idx) => <NewsCard key={idx} item={n} index={idx} />)
                ) : (
                  <div className="text-sm text-gray-500 p-4">No news yet — add your first announcement.</div>
                )}
              </div>
            </section>

            {/* Activity */}
            <aside className="bg-white rounded-2xl shadow p-4">
              <h3 className="text-lg font-semibold mb-2">Recent Activity</h3>
              <ul className="space-y-3">
                {recentActivity.map((a, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-start justify-between"
                  >
                    <div>
                      <div className="font-medium">{a.text}</div>
                      <div className="text-xs text-gray-400">{a.date}</div>
                    </div>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-4">
                <Button variant="outline" onClick={() => navigate("/dashboard/activity")}>View all activity</Button>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
