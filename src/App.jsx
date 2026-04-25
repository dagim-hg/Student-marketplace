import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import CreateListing from './pages/CreateListing';
import ListingDetails from './pages/ListingDetails';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';

// Layout
const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  
  return (
    <div className="app-container flex" style={{ flexDirection: 'column', minHeight: '100vh' }}>
      <header className="glass-panel" style={{ position: 'sticky', top: 0, zIndex: 100, borderRadius: 0, padding: '1rem 0', borderTop: 'none', borderLeft: 'none', borderRight: 'none', backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(8px)' }}>
        <div className="container flex items-center justify-between">
          <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)' }}>
            Student Market
          </div>
          <nav className="flex items-center" style={{ gap: '1rem' }}>
            <a href="/">Home</a>
            {user ? (
              <>
                <a href="/create">Sell Item</a>
                <a href="/dashboard">Dashboard</a>
                {user.role === 'Admin' && <a href="/admin">Moderation</a>}
                <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={logout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <a href="/login" className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem' }}>Login</a>
                <a href="/signup" className="btn btn-primary" style={{ padding: '0.4rem 0.8rem' }}>Signup</a>
              </>
            )}
          </nav>
        </div>
      </header>
      
      <main style={{ flex: 1, padding: '2rem 0' }}>
        {children}
      </main>
      
      <footer style={{ padding: '2rem 0', textAlign: 'center', borderTop: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
        <div className="container">
          <p>© {new Date().getFullYear()} Student Marketplace. Campus-only trading.</p>
        </div>
      </footer>
    </div>
  );
};

// Protected Route Guard
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (requireAdmin && user.role !== 'Admin') {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

// App Component wraps all in AuthProvider
function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/listing/:id" element={<ListingDetails />} />
          
          {/* Protected Student Routes */}
          <Route 
            path="/create" 
            element={<ProtectedRoute><CreateListing /></ProtectedRoute>} 
          />
          <Route 
            path="/dashboard" 
            element={<ProtectedRoute><Dashboard /></ProtectedRoute>} 
          />
          <Route 
            path="/profile" 
            element={<ProtectedRoute><Profile /></ProtectedRoute>} 
          />
          
          {/* Protected Admin Routes */}
          <Route 
            path="/admin" 
            element={<ProtectedRoute requireAdmin={true}><AdminDashboard /></ProtectedRoute>} 
          />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </AuthProvider>
  );
}

export default App;
