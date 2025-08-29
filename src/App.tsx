import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { CustomerDashboard } from './components/customer/CustomerDashboard';
import { AgentDashboard } from './components/agent/AgentDashboard';
import { AdminLoginForm } from './components/auth/AdminLoginForm';
import { AgentLoginForm } from './components/auth/AgentLoginForm';
import {type ReactNode } from 'react';

type UserRole = 'admin' | 'agent' | null;

interface User {
  email: string;
  name: string;
  role: UserRole;
  permissions: string[];
}

// Protected Route Component
interface ProtectedRouteProps {
  children: ReactNode;
  user: User | null;
  requiredRole: 'admin' | 'agent';
}

function ProtectedRoute({ children, user, requiredRole }: ProtectedRouteProps) {
  if (!user) {
    return <Navigate to={`/${requiredRole}-login`} replace />;
  }

  if (requiredRole && user.role !== requiredRole && user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
}

// Main App Component with Router Logic
function AppContent() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  const handleLogin = (role: 'admin' | 'agent', userData: User) => {
    setUser(userData);

    // Redirect to the appropriate dashboard based on role
    if (role === 'admin') {
      navigate('/admin');
    } else if (role === 'agent') {
      navigate('/agent');
    }
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <Routes>
      {/* Customer Dashboard - Default route */}
      <Route
        path="*"
        element={
          <CustomerDashboard />
        }
      />

      {/* Admin Login Route */}
      <Route
        path="/admin-login"
        element={
          user ? (
            <Navigate to="/admin" replace />
          ) : (
            <AdminLoginForm
              onLogin={(userData) => handleLogin('admin', userData)}
              onBack={() => navigate('/')}
            />
          )
        }
      />

      {/* Agent Login Route */}
      <Route
        path="/agent-login"
        element={
          user ? (
            <Navigate to="/agent" replace />
          ) : (
            <AgentLoginForm
              onLogin={(userData) => handleLogin('agent', userData)}
              onBack={() => navigate('/')}
            />
          )
        }
      />

      {/* Admin Dashboard - Protected */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute user={user} requiredRole="admin">
            <AdminDashboard
              user={user!}
              onLogout={handleLogout}
            />
          </ProtectedRoute>
        }
      />

      {/* Agent Dashboard - Protected */}
      <Route
        path="/agent/*"
        element={
          <ProtectedRoute user={user} requiredRole="agent">
            <AgentDashboard
              user={user!}
              onLogout={handleLogout}
            />
          </ProtectedRoute>
        }
      />

      {/* Catch all route - redirect to customer dashboard */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

// Main App Component
export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}