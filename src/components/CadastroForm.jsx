import { useState } from 'react';
import { Link } from 'react-router-dom';

function CadastroForm() {
  const [usuario, setUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [erro, setErro] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (senha !== confirmarSenha) {
      setErro('As senhas não coincidem.');
      return;
    }

    setErro('');
    console.log({ usuario, email, cpf, telefone, senha });
    // depois: chamar a API de cadastro (fetch/axios)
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

          <label htmlFor="usuario" className="form-label">Usuário:</label>
          <input
            type="text"
            id="usuario"
            className="form-control"
            placeholder="Escolha um usuário"
            pattern="[A-Za-z0-9]{3,15}"
            title="Apenas letras e números, de 3 a 15 caracteres."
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

          <input type="submit" value="Cadastrar" className="btn btn-primary" />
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