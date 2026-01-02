// App.tsx
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthProvider, EditProfile, RegisterForm, useAuth } from './features/auth';
import { LoginForm } from './features/auth';

// A component to show auth status
function AuthStatus() {
  const { user, logout, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <div className="p-4 bg-yellow-50 text-yellow-800">Not logged in</div>;
  }
  
  return (
    <div className="p-4 bg-green-50 text-green-800 flex justify-between items-center">
      <div>
        Logged in as <strong>{user?.displayName}</strong> (@{user?.username})
        <div className="text-sm text-green-600">
          Email: {user?.email} • Joined: {new Date(user?.dateJoined || '').toLocaleDateString()}
        </div>
      </div>
      <button
        onClick={logout}
        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
}

// A simple navigation
function Navigation() {
  const { isAuthenticated } = useAuth();
  
  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-gray-900">
              BlogSpace
            </Link>
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className="text-gray-700 hover:text-gray-900 px-3 py-2">
                Home
              </Link>
              <Link to="/explore" className="text-gray-700 hover:text-gray-900 px-3 py-2">
                Explore
              </Link>
              {isAuthenticated && (
                <Link to="/dashboard" className="text-gray-700 hover:text-gray-900 px-3 py-2">
                  Dashboard
                </Link>
              )}
              {isAuthenticated && (
                <Link to="/settings" className="text-gray-700 hover:text-gray-900 px-3 py-2">
                  Settings
                </Link>
              )}
              
              <Link to="/register" className="text-gray-700 hover:text-gray-900 px-3 py-2">
                Register
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Protected route component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  return <>{children}</>;
}

// Dashboard page (protected)
function Dashboard() {
  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="border-4 border-dashed border-gray-200 rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-4">Welcome to Your Dashboard</h2>
        <p className="text-gray-600 mb-4">
          You're successfully logged in! This is where your blog posts, comments, 
          and social feed will appear.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-lg mb-2">Create Post</h3>
            <p className="text-gray-600">Start writing your first blog post</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-lg mb-2">View Feed</h3>
            <p className="text-gray-600">See what others are blogging about</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-lg mb-2">Your Profile</h3>
            <p className="text-gray-600">Edit your profile and settings</p>
          </div>
        </div>
      </div>
    </div>
  );
}
// Create RegisterPage component
function RegisterPage() {
  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="border-4 border-dashed border-gray-200 rounded-lg p-8">
        <div className="max-w-md mx-auto">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}


// Home page
function Home() {
  const { isAuthenticated } = useAuth();
  
  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="border-4 border-dashed border-gray-200 rounded-lg p-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to BlogSpace
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          A social platform for bloggers to share ideas, connect, and grow together.
        </p>
        {!isAuthenticated && (
          <div className="max-w-md mx-auto">
            <LoginForm />
          </div>
        )}
      </div>
    </div>
  );
}

// Main App component with routing
function AppContent() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <AuthStatus />
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Home />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/settings" 
            element={
              <ProtectedRoute>
                <EditProfile />
              </ProtectedRoute>
            } 
          />
          <Route path="/explore" element={<div>Explore Page (Coming Soon)</div>} />
        </Routes>
      </main>
    </div>
  );
}
// In App.tsx, add to Routes




function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;