import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { AuthProvider } from '@/contexts/AuthContext.jsx';
import { ThemeProvider } from '@/contexts/ThemeContext.jsx'; // <-- Import ThemeProvider here

import Navbar from '@/components/Navbar.jsx';
import Footer from '@/components/Footer.jsx';
import { Toaster } from '@/components/ui/toaster.jsx';

import HomePage from '@/pages/HomePage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import ActivitiesPage from '@/pages/ActivitiesPage.jsx';
import MembershipPage from '@/pages/MembershipPage.jsx';
import ResourcesPage from '@/pages/ResourcesPage.jsx';
import GalleryPage from '@/pages/GalleryPage.jsx';
import BlogPage from '@/pages/BlogPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import MemberPortal from '@/pages/MemberPortal.jsx';
import PrivacyPolicy from '@/pages/PrivacyPolicy.jsx';
import Dashboard from '@/pages/Dashboard.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import Settings from '@/pages/Settings.jsx';
import Profile from '@/pages/Profile.jsx';
import JoinProject from '@/pages/JoinProject.jsx';
import NewProject from '@/pages/NewProject';
import AllCollections from '@/pages/AllCollections';


function App() {
  return (
    <AuthProvider>
      <ThemeProvider> {/* Wrap with ThemeProvider */}
        <Router>
          <div className="flex flex-col min-h-screen bg-brand-light-gray text-brand-dark dark:bg-gray-900 dark:text-gray-100">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/activities" element={<ActivitiesPage />} />
                <Route path="/membership" element={<MembershipPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/portal" element={<MemberPortal />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/dashboard/settings" element={<Settings />} />
              <Route path="/dashboard/profile" element={<Profile />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/dashboard/join" element={<JoinProject />} />
              <Route path="/dashboard/new" element={<NewProject />} />
              <Route path="/dashboard/all-data" element={<AllCollections />} />

              </Routes>
            </main>
            <Footer />
            <Toaster />
          </div>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
