import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import { Toaster } from "react-hot-toast";

import AddPet from "./components/AddPet";
import Home from "./components/Home";

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <div className="min-h-screen">
        <nav className="bg-white/70 backdrop-blur-md sticky top-0 z-50 border-b border-orange-100/50 py-4 px-8 flex justify-between items-center">
          <Link
            to="/"
            className="text-2xl font-bold text-[#e67e51] tracking-tight flex items-center gap-2"
          >
            <span className="text-3xl">🐾</span> Pet
            <span className="text-gray-800">Adopt</span>
          </Link>
          <div className="space-x-8 flex items-center">
            <Link
              to="/"
              className="font-semibold text-gray-600 hover:text-[#e67e51] transition"
            >
              Início
            </Link>
            <Link
              to="/add"
              className="bg-[#436d58] text-white px-6 py-2.5 rounded-full font-bold hover:bg-[#345343] shadow-lg shadow-green-900/20 transition-all active:scale-95"
            >
              Cadastrar Pet
            </Link>
          </div>
        </nav>

        <main className="container mx-auto p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddPet />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
