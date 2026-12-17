import { useEffect, useState } from 'react';

const API_URL = 'https://onibus-backend.onrender.com';

function obterAuth() {
  try {
    return JSON.parse(localStorage.getItem('unibus_auth')) || {};
  } catch {
    return {};
  }
}

function PerfilUsuario() {
  const [perfil, setPerfil] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    let ativo = true;

    async function carregarPerfil() {
      setCarregando(true);
      setErro('');

      try {
        const { token } = obterAuth();
        const resposta = await fetch(`${API_URL}/usuarios/me`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        const texto = await resposta.text();
        let dados = {};
        try {
          dados = texto ? JSON.parse(texto) : {};
        } catch {
          dados = texto ? { mensagem: texto } : {};
        }

        if (!resposta.ok) {
          throw new Error(dados.message || dados.mensagem || dados.error || 'Não foi possível carregar o perfil.');
        }

        if (ativo) {
          setPerfil(dados.usuario || dados.user || dados.data || dados);
        }
      } catch (error) {
        if (ativo) setErro(error.message || 'Não foi possível conectar ao servidor.');
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    carregarPerfil();
    return () => {
      ativo = false;
    };
  }, []);

  if (carregando) return <section><h2>Perfil</h2><p>Carregando...</p></section>;

  return (
    <section>
      <h2>Perfil</h2>
      {erro && <p className="text-danger">{erro}</p>}
      {perfil && (
        <div className="perfil-dados">
          <p><strong>Nome:</strong> {perfil.nome || perfil.name || '-'}</p>
          <p><strong>Email:</strong> {perfil.email || '-'}</p>
          <p><strong>CPF:</strong> {perfil.cpf || '-'}</p>
          <p><strong>Telefone:</strong> {perfil.telefone || '-'}</p>
          <p><strong>Tipo de usuário:</strong> {perfil.tipoUsuario || perfil.tipo || perfil.role || '-'}</p>
        </div>
      )}
    </section>
  );
}

export default PerfilUsuario;
