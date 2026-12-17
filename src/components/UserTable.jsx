import { useEffect, useState } from 'react';

const API_URL = 'https://onibus-backend.onrender.com';

function obterToken() {
  try {
    return JSON.parse(localStorage.getItem('unibus_auth'))?.token;
  } catch {
    return null;
  }
}

function UserTable() {
  const [usuarios, setUsuarios] = useState([]);
  const [pagina, setPagina] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [termoBusca, setTermoBusca] = useState('');
  const [nomeAplicado, setNomeAplicado] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [editando, setEditando] = useState(null);
  const [formulario, setFormulario] = useState({
    nome: '',
    email: '',
    senha: '',
    cpf: '',
    telefone: '',
    tipoUsuario: 'ALUNO',
  });

  async function carregarUsuarios(paginaAtual = pagina) {
    setCarregando(true);
    setErro('');

    try {
      const token = obterToken();
      const nome = nomeAplicado.trim();
      const url = nome
        ? `${API_URL}/usuarios?nome=${encodeURIComponent(nome)}&page=${paginaAtual}&size=5`
        : `${API_URL}/usuarios?page=${paginaAtual}&size=5&sort=nome`;
      const resposta = await fetch(
        url,
        { headers: token ? { Authorization: `Bearer ${token}` } : {} }
      );
      const texto = await resposta.text();
      let dados = {};
      try {
        dados = texto ? JSON.parse(texto) : {};
      } catch {
        dados = texto ? { mensagem: texto } : {};
      }

      if (!resposta.ok) {
        throw new Error(dados.message || dados.mensagem || dados.error || 'Não foi possível carregar os usuários.');
      }

      const lista = Array.isArray(dados)
        ? dados
        : dados.content || dados.usuarios || dados.data?.content || dados.data || [];
      setUsuarios(Array.isArray(lista) ? lista : []);
      setTotalPaginas(
        typeof dados.totalPages === 'number'
          ? dados.totalPages
          : dados.page?.totalPages || dados.data?.totalPages || 1
      );
    } catch (error) {
      setErro(error.message || 'Não foi possível conectar ao servidor.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarUsuarios(pagina);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagina, nomeAplicado]);

  function buscarUsuarios(event) {
    event.preventDefault();
    setPagina(0);
    setNomeAplicado(termoBusca.trim());
  }

  function limparBusca() {
    setTermoBusca('');
    setPagina(0);
    setNomeAplicado('');
  }

  function iniciarEdicao(usuario) {
    setEditando(usuario.id);
    setFormulario({
      nome: usuario.nome || '',
      email: usuario.email || '',
      senha: '',
      cpf: usuario.cpf || '',
      telefone: usuario.telefone || '',
      tipoUsuario: usuario.tipoUsuario || usuario.tipo || 'ALUNO',
    });
  }

  async function salvarEdicao(event) {
    event.preventDefault();

    try {
      const token = obterToken();
      const resposta = await fetch(`${API_URL}/usuarios/${editando}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(formulario),
      });

      const texto = await resposta.text();
      let dados = {};
      try {
        dados = texto ? JSON.parse(texto) : {};
      } catch {
        dados = texto ? { mensagem: texto } : {};
      }
      if (!resposta.ok) {
        throw new Error(dados.message || dados.mensagem || dados.error || 'Não foi possível editar o usuário.');
      }

      setEditando(null);
      await carregarUsuarios();
    } catch (error) {
      setErro(error.message || 'Não foi possível editar o usuário.');
    }
  }

  async function excluirUsuario(usuario) {
    if (!window.confirm(`Excluir o usuário ${usuario.nome}?`)) return;

    try {
      const token = obterToken();
      const resposta = await fetch(`${API_URL}/usuarios/${usuario.id}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!resposta.ok) {
        const texto = await resposta.text();
        throw new Error(texto || 'Não foi possível excluir o usuário.');
      }
      await carregarUsuarios();
    } catch (error) {
      setErro(error.message || 'Não foi possível excluir o usuário.');
    }
  }

  return (
    <section>
      <h2>Usuários</h2>
      <form onSubmit={buscarUsuarios} className="d-flex gap-2 align-items-center mb-3">
        <input
          type="search"
          className="form-control"
          placeholder="Buscar usuário por nome"
          value={termoBusca}
          onChange={(event) => setTermoBusca(event.target.value)}
          aria-label="Buscar usuário por nome"
        />
        <button type="submit" className="btn btn-primary">Pesquisar</button>
        {nomeAplicado && (
          <button type="button" className="btn btn-secondary" onClick={limparBusca}>Limpar</button>
        )}
      </form>
      {erro && <p className="text-danger">{erro}</p>}
      {carregando ? (
        <p>Carregando...</p>
      ) : (
        <div className="table-responsive" id="azul">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Email</th>
                <th>Tipo</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((usuario) => (
                <tr key={usuario.id}>
                  <td>{usuario.id}</td>
                  <td>{usuario.nome}</td>
                  <td>{usuario.email}</td>
                  <td>{usuario.tipoUsuario || usuario.tipo || 'ALUNO'}</td>
                  <td>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => iniciarEdicao(usuario)}>Editar</button>{' '}
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => excluirUsuario(usuario)}>Excluir</button>
                  </td>
                </tr>
              ))}
              {usuarios.length === 0 && (
                <tr><td colSpan="5">Nenhum usuário encontrado.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {totalPaginas > 1 && (
        <div className="d-flex gap-2 align-items-center mt-3">
          <button type="button" className="btn btn-secondary" disabled={pagina === 0} onClick={() => setPagina(pagina - 1)}>Anterior</button>
          <span>Página {pagina + 1} de {totalPaginas}</span>
          <button type="button" className="btn btn-secondary" disabled={pagina + 1 >= totalPaginas} onClick={() => setPagina(pagina + 1)}>Próxima</button>
        </div>
      )}

      {editando !== null && (
        <form onSubmit={salvarEdicao} className="mt-4">
          <h3>Editar usuário</h3>
          {[
            ['nome', 'Nome'],
            ['email', 'Email'],
            ['senha', 'Nova senha'],
            ['cpf', 'CPF'],
            ['telefone', 'Telefone'],
          ].map(([campo, rotulo]) => (
            <div key={campo} className="mb-2">
              <label htmlFor={campo} className="form-label">{rotulo}:</label>
              <input
                id={campo}
                className="form-control"
                type={campo === 'senha' ? 'password' : campo === 'email' ? 'email' : 'text'}
                value={formulario[campo]}
                onChange={(event) => setFormulario({ ...formulario, [campo]: event.target.value })}
                required
              />
            </div>
          ))}
          <label htmlFor="tipoUsuario" className="form-label">Tipo:</label>
          <select
            id="tipoUsuario"
            className="form-control"
            value={formulario.tipoUsuario}
            onChange={(event) => setFormulario({ ...formulario, tipoUsuario: event.target.value })}
          >
            <option value="ALUNO">ALUNO</option>
            <option value="MOTORISTA">MOTORISTA</option>
            <option value="ADMIN">ADMIN</option>
          </select>
          <div className="mt-3">
            <button type="submit" className="btn btn-primary">Salvar</button>{' '}
            <button type="button" className="btn btn-secondary" onClick={() => setEditando(null)}>Cancelar</button>
          </div>
        </form>
      )}
    </section>
  );
}

export default UserTable;
