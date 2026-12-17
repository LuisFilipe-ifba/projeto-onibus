
// importando os css e os components
import './App.css';
import { Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './css/style.css';
import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

// Importando as páginas
import Home from './pages/Home';
import Login from './pages/Login';
import Usuarios from './pages/Usuarios';
import Cadastro from './pages/Cadastro'; 



function App() {
  const [usuarioLogado, setUsuarioLogado] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('unibus_auth'))?.usuario || null;
    } catch {
      return null;
    }
  });

  function handleLogin(usuario) {
    setUsuarioLogado(usuario);
  }

  function handleLogout() {
    localStorage.removeItem('unibus_auth');
    setUsuarioLogado(null);
  }

  return (
      <div className="app">
      <Navbar />

      <div className="conteudo">
        <Header usuario={usuarioLogado} onLogout={handleLogout} />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/cadastro" element={<Cadastro />} />
            <Route path="/usuarios" element={<Usuarios />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
    
  );
}

export default App;