import PromptOptimizerPage from './pages/PromptOptimizerPage';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d0d0d] to-[#1a1a1a] text-white selection:bg-gray-700 selection:text-white">
      <Navbar />
      <main className="px-4 py-6 sm:px-6 lg:px-10">
        <Routes>
          <Route path="/" element={<PromptOptimizerPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
