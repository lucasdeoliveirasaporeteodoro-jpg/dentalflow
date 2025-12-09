import React, { useState } from 'react';
import { BookingForm } from './components/BookingForm';
import { AdminPanel } from './components/AdminPanel';
import { AIChat } from './components/AIChat';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Activity, ShieldCheck, Home } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  const isAdmin = location.pathname === '/admin';

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-teal-600 p-2 rounded-lg text-white group-hover:bg-teal-700 transition-colors">
            <Activity className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">
            Dental<span className="text-teal-600">Flow</span>
          </span>
        </Link>
        
        <nav className="flex items-center gap-4">
          {!isAdmin ? (
             <Link 
               to="/admin" 
               className="text-sm font-medium text-slate-500 hover:text-teal-600 flex items-center gap-1 transition-colors"
             >
               <ShieldCheck className="w-4 h-4" />
               <span className="hidden sm:inline">Área Administrativa</span>
             </Link>
          ) : (
            <Link 
               to="/" 
               className="text-sm font-medium text-slate-500 hover:text-teal-600 flex items-center gap-1 transition-colors"
             >
               <Home className="w-4 h-4" />
               <span className="hidden sm:inline">Voltar ao Site</span>
             </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-slate-900 text-slate-400 py-12 mt-20">
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
      <div>
        <h4 className="text-white font-bold text-lg mb-4">DentalFlow</h4>
        <p>Cuidando do seu sorriso com tecnologia e carinho. Agende sua consulta hoje mesmo.</p>
      </div>
      <div>
        <h4 className="text-white font-bold text-lg mb-4">Contato</h4>
        <p>Av. Paulista, 1000 - São Paulo</p>
        <p>(11) 99999-9999</p>
        <p>contato@dentalflow.com.br</p>
      </div>
      <div>
        <h4 className="text-white font-bold text-lg mb-4">Horários</h4>
        <p>Segunda a Sexta: 09:00 - 18:00</p>
        <p>Sábado: 09:00 - 13:00</p>
        <p>Domingo: Fechado</p>
      </div>
    </div>
    <div className="text-center mt-12 pt-8 border-t border-slate-800 text-xs">
      &copy; {new Date().getFullYear()} DentalFlow. Todos os direitos reservados.
    </div>
  </footer>
);

const HomePage: React.FC = () => {
  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="text-center space-y-4 px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
          Seu Sorriso Merece o <span className="text-teal-600">Melhor Cuidado</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Tecnologia avançada, profissionais especializados e um ambiente acolhedor para você.
          Utilize nosso agendamento inteligente abaixo.
        </p>
      </section>

      {/* Booking Widget */}
      <section className="px-4">
        <BookingForm />
      </section>
      
      <AIChat />
    </div>
  );
};

const AdminPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  // Simple mock authentication
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Senha incorreta (Dica: admin123)');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 max-w-sm w-full">
          <h2 className="text-2xl font-bold text-center mb-6 text-slate-800">Acesso Restrito</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Senha de Acesso</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                placeholder="Digite a senha..."
              />
              <p className="text-xs text-slate-400 mt-1">Dica para demo: admin123</p>
            </div>
            <button
              type="submit"
              className="w-full bg-slate-800 text-white py-2 rounded-lg font-semibold hover:bg-slate-900 transition-colors"
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <AdminPanel />
    </div>
  );
};

function App() {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;
