/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Trainings from './components/Trainings';
import Gallery from './components/Gallery';
import FeaturedResources from './components/FeaturedResources';
import Footer from './components/Footer';
import TrainingsPage from './pages/Trainings';
import TrainingDetails from './pages/TrainingDetails';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function LandingPage() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 antialiased">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Trainings />
        <Gallery />
        <FeaturedResources />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/trainings" element={<TrainingsPage />} />
        <Route path="/trainings/:slug" element={<TrainingDetails />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
      </Routes>
    </>
  );
}
