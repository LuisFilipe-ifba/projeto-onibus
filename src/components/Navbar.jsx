import { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Navbar({ usuarioEhAdmin }) {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  return (
    <>
      <button
        className="menu-toggle"
        onClick={() => setAberto(!aberto)}
        aria-label="Abrir menu"
        aria-expanded={aberto}
      >
        {aberto ? '✕' : '☰'}
      </button>

      {/* fundo escuro: clicar fora fecha o menu (só no celular) */}
      {aberto && <div className="sidebar-backdrop" onClick={fechar} />}

      <nav id="menu" className={`sidebar ${aberto ? 'aberta' : ''}`}>
        <ul>
          <li><NavLink to="/" onClick={fechar}>Home</NavLink></li>
          <li><NavLink to="/login" onClick={fechar}>Login</NavLink></li>
          <li><NavLink to="/cadastro" onClick={fechar}>Cadastro</NavLink></li>
          {usuarioEhAdmin && <li><NavLink to="/usuarios" onClick={fechar}>Usuarios</NavLink></li>}
        </ul>
      </nav>
    </>
  );
}

export default Navbar;