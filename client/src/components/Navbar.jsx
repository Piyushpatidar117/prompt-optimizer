import { Wand2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-700 bg-[#0d0d0d]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-2 text-lg font-semibold text-white">
          <Wand2 className="h-6 w-6 text-blue-400" />
          <Link to="/">Prompt Genie</Link>
        </div>
        <div>
          {isAuthenticated ? (
            <button onClick={handleLogout} className="text-sm font-medium text-gray-400 hover:text-white transition">Logout</button>
          ) : (
            <Link to="/login" className="text-sm font-medium text-gray-400 hover:text-white transition">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
