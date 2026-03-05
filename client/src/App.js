import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { theme } from './theme';
import { useAuth } from './context/AuthContext';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Layout from './components/layout/Layout';

// Intro Popup Component
import IntroPopup from './components/IntroPopup';

// Page Components
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MovieDetails from './pages/MovieDetails';
import Search from './pages/Search';
import Profile from './pages/Profile';
import MyCollection from './pages/MyCollection';
import NotFound from './pages/NotFound';

// Admin Components
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';

// Private Route Component
import PrivateRoute from './components/routing/PrivateRoute';
import AdminPrivateRoute from './components/admin/AdminPrivateRoute';

function App() {
  const { loadUser } = useAuth();
  const [showIntro, setShowIntro] = useState(() => {
    // Check if user has seen the intro before
    const hasSeenIntro = localStorage.getItem('hasSeenIntro');
    return !hasSeenIntro;
  });

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const handleCloseIntro = () => {
    setShowIntro(false);
    // Mark that user has seen the intro
    localStorage.setItem('hasSeenIntro', 'true');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="app">
        {/* Animated background elements */}
        <div className="animated-bg">
          <div className="bg-bubble" style={{ width: '300px', height: '300px', top: '10%', left: '5%' }}></div>
          <div className="bg-bubble" style={{ width: '200px', height: '200px', top: '70%', left: '80%' }}></div>
          <div className="bg-bubble" style={{ width: '150px', height: '150px', top: '30%', left: '70%' }}></div>
          <div className="bg-bubble" style={{ width: '250px', height: '250px', top: '60%', left: '15%' }}></div>
        </div>
        <Navbar onShowIntro={() => setShowIntro(true)} />
        <main className="main-content">
          <Routes>
            <Route element={<Layout />}>  {/* Main layout for non-admin routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/movie/:id" element={<MovieDetails />} />
              <Route path="/search" element={<Search />} />
              <Route path="/my-collection" element={<MyCollection />} />
              <Route path="/profile" element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              } />
              <Route path="*" element={<NotFound />} />
            </Route>
            
            {/* Admin Routes - No layout wrapping */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={
              <AdminPrivateRoute>
                <AdminDashboard />
              </AdminPrivateRoute>
            } />
            <Route path="/admin/users" element={
              <AdminPrivateRoute>
                <AdminUsers />
              </AdminPrivateRoute>
            } />
            <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          </Routes>
        </main>
        <Footer onShowIntro={() => setShowIntro(true)} />
        
        {/* Intro Popup */}
        <IntroPopup open={showIntro} onClose={handleCloseIntro} />
      </div>
    </ThemeProvider>
  );
}

export default App;