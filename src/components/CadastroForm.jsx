import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function CadastroForm() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (senha !== confirmarSenha) {
      setErro('As senhas não coincidem.');
      return;
    }

    setErro('');
    setSucesso('');
    setCarregando(true);

    try {
      const resposta = await fetch('https://onibus-backend.onrender.com/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: usuario,
          email,
          senha,
          cpf,
          telefone,
          tipoUsuario: 'ALUNO',
        }),
      });

      const conteudo = await resposta.text();
      let dados = {};
      try {
        dados = conteudo ? JSON.parse(conteudo) : {};
      } catch {
        dados = { mensagem: conteudo };
      }

      if (!resposta.ok) {
        throw new Error(dados.message || dados.mensagem || dados.error || 'Não foi possível concluir o cadastro.');
      }

      setSucesso('Cadastro realizado com sucesso.');
      setTimeout(() => navigate('/login'), 800);
    } catch (error) {
      setErro(error.message || 'Não foi possível conectar ao servidor.');
    } finally {
      setCarregando(false);
    }
  }

  function handleReset() {
    setUsuario('');
    setEmail('');
    setCpf('');
    setTelefone('');
    setSenha('');
    setConfirmarSenha('');
    setErro('');
  }

  return (
    <section className="pagina-form">
      <h2>Cadastro</h2>
      <div className="formulario">
        <form onSubmit={handleSubmit} onReset={handleReset}>
          <h3>Crie sua conta</h3>

          <label htmlFor="usuario" className="form-label">Nome:</label>
          <input
            type="text"
            id="usuario"
            className="form-control"
            placeholder="Digite seu nome"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />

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

          <label htmlFor="cpf" className="form-label">CPF:</label>
          <input
            type="text"
            id="cpf"
            className="form-control"
            placeholder="Digite seu CPF"
            inputMode="numeric"
            maxLength={14}
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
            required
          />

          <label htmlFor="telefone" className="form-label">Telefone:</label>
          <input
            type="tel"
            id="telefone"
            className="form-control"
            placeholder="Digite seu telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required
          />

          <label htmlFor="senha" className="form-label">Senha:</label>
          <input
            type="password"
            id="senha"
            className="form-control"
            placeholder="Crie uma senha"
            pattern="[A-Za-z0-9]{6,15}"
            title="Apenas letras e números, de 6 a 15 caracteres."
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />

          <label htmlFor="confirmarSenha" className="form-label">Confirmar senha:</label>
          <input
            type="password"
            id="confirmarSenha"
            className="form-control"
            placeholder="Repita a senha"
            value={confirmarSenha}
            onChange={(e) => setConfirmarSenha(e.target.value)}
            required
          />

          {erro && <p className="text-danger">{erro}</p>}
          {sucesso && <p className="text-success">{sucesso}</p>}

          <input type="submit" value={carregando ? 'Cadastrando...' : 'Cadastrar'} className="btn btn-primary" disabled={carregando} />
          <input type="reset" value="Limpar" className="btn btn-secondary" />

          <p>
            Já tem conta? <Link to="/login">Entrar</Link>
          </p>
        </form>
      </div>
    </section>
  );
}

export default CadastroForm;