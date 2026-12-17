
// importando os css e os components
import './App.css';
import { Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './css/style.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

// Importando as páginas
import Home from './pages/Home';
import Login from './pages/Login';
import Usuarios from './pages/Usuarios';
import Cadastro from './pages/Cadastro'; 



function App() {

  
  return (
      <div className="app">
      <Navbar />

      <div className="conteudo">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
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