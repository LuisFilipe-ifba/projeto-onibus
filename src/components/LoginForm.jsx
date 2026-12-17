import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function LoginForm({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      const resposta = await fetch('https://onibus-backend.onrender.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      });

      const conteudo = await resposta.text();
      let dados = {};
      try {
        dados = conteudo ? JSON.parse(conteudo) : {};
      } catch {
        dados = { mensagem: conteudo };
      }

      if (!resposta.ok) {
        throw new Error(dados.message || dados.mensagem || dados.error || 'Usuário ou senha inválidos.');
      }

      const usuarioResposta = dados.usuario || dados.user || dados.data?.usuario || dados.data?.user || dados;
      const usuario = {
        ...usuarioResposta,
        nome: usuarioResposta.nome || usuarioResposta.name || dados.nome || dados.name || email,
        email: usuarioResposta.email || dados.email || email,
        tipo: usuarioResposta.tipo || usuarioResposta.tipoUsuario || usuarioResposta.role || dados.tipo || dados.tipoUsuario || dados.role || 'ALUNO',
      };
      const token = dados.token || dados.accessToken || dados.access_token || dados.data?.token;
      localStorage.setItem('unibus_auth', JSON.stringify({ token, usuario }));
      onLogin(usuario);
      navigate('/');
    } catch (error) {
      setErro(error.message || 'Não foi possível conectar ao servidor.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="pagina-form">
      <h2>Login</h2>
      <div className="formulario">
        <form onSubmit={handleSubmit}>
          <h3>Digite suas credenciais</h3>

          <label htmlFor="email" className="form-label">Email:</label>
          <input
            type="email"
            id="email"
            className="form-control"
            placeholder="Digite seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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

          {erro && <p className="text-danger">{erro}</p>}

          <input type="submit" value={carregando ? 'Entrando...' : 'Entrar'} className="btn btn-primary" disabled={carregando} />

          <p>
            Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link>
          </p>
        </form>
      </div>
    </section>
  );
}

export default LoginForm;