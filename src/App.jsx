import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import Home from '@/pages/Home.jsx';
import Services from '@/pages/Services.jsx';
import Login from '@/pages/Login.jsx';
import Register from '@/pages/Register.jsx';
import Dashboard from '@/pages/Dashboard.jsx';
import AdminDashboard from '@/pages/AdminDashboard.jsx';
import Contact from '@/pages/Contact.jsx';
import About from '@/pages/About.jsx';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-900">
          <Helmet>
            <title>Consultoría RRHH Renchi SPA - Expertos en Recursos Humanos</title>
            <meta name="description" content="Consultoría especializada en Recursos Humanos. Ofrecemos servicios de reclutamiento, capacitación, evaluación de desempeño y más para potenciar tu empresa." />
            <meta property="og:title" content="Consultoría RRHH Renchi SPA - Expertos en Recursos Humanos" />
            <meta property="og:description" content="Consultoría especializada en Recursos Humanos. Ofrecemos servicios de reclutamiento, capacitación, evaluación de desempeño y más para potenciar tu empresa." />
          </Helmet>
          
          <Navbar />
          
          <main className="pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/servicios" element={<Services />} />
              <Route path="/nosotros" element={<About />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/registro" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>
          
          <Toaster />
        </div>
      </Router>
    </AuthProvider>
  );
}