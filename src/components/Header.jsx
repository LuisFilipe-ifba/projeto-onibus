
import { useNavigate } from 'react-router-dom';

function Header({ usuario, onLogout }) {
  const navigate = useNavigate();

  function sair() {
    onLogout();
    navigate('/login');
  }

  return (
    <header>
      <h1>UniBus</h1>
      {usuario && (
        <div className="usuario-logado">
          <button type="button" className="btn btn-outline-light btn-sm" onClick={() => navigate('/perfil')}>
            Perfil
          </button>
          <div className="usuario-dados">
            <strong>{usuario.nome || usuario.name || usuario.email}</strong>
            <span>{usuario.tipo || usuario.tipoUsuario || usuario.role || 'ALUNO'}</span>
          </div>
          <button type="button" className="btn btn-light btn-sm" onClick={sair}>
            Sair
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;