import { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import UserView from './pages/UserView';
import AdminView from './pages/AdminView';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import FloatingBasket from './components/FloatingBasket';
import { type Card } from './types';

function App() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // --- Basket state is now managed directly in the App component ---
  const [basket, setBasket] = useState<Card[]>([]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <div>
      <nav className="bg-gray-800 p-4 flex justify-between items-center sticky top-0 z-50">
        <Link to="/" className="text-xl font-bold">K-Pop Gallery</Link>
        <div>
          <Link to="/admin" className="mr-4">Admin</Link>
          {user ? (
            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
              Logout
            </button>
          ) : (
            <Link to="/login" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Login
            </Link>
          )}
        </div>
      </nav>

      <main className="p-4">
        <Routes>
          {/* We now pass the basket state and setter function down as props */}
          <Route path="/" element={<UserView basket={basket} setBasket={setBasket} />} />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <AdminView />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>
      
      {/* The FloatingBasket now also receives the basket state as a prop */}
      {!user && <FloatingBasket basket={basket} />}
    </div>
  );
}

export default App;