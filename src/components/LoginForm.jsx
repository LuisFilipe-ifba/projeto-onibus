import { useState } from 'react';
import { Link } from 'react-router-dom';

function LoginForm() {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    console.log({ usuario, senha });
    // depois: chamar a API de login (fetch/axios)
  }

  return (
    <section className="pagina-form">
      <h2>Login</h2>
      <div className="formulario">
        <form onSubmit={handleSubmit}>
          <h3>Digite suas credenciais</h3>

          <label htmlFor="usuario" className="form-label">Usuário:</label>
          <input
            type="text"
            id="usuario"
            className="form-control"
            placeholder="Digite seu usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />

          <label htmlFor="senha" className="form-label">Senha:</label>
          <input
            type="password"
            id="senha"
            className="form-control"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />

          <input type="submit" value="Entrar" className="btn btn-primary" />

          <p>
            Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link>
          </p>
        </form>
      </div>
    </section>
  );
}

export default LoginForm;