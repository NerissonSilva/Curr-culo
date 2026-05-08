export const metadata = {
  title: 'Projetos e Repositórios | Nerisson Silva',
};

async function getRepos() {
  try {
    // Integração com API Pública do GitHub
    const res = await fetch('https://api.github.com/users/NerissonSilva/repos?sort=updated&per_page=6', {
      next: { revalidate: 3600 } // Revalida a cada 1 hora
    });
    
    if (!res.ok) {
      throw new Error('Falha ao buscar repositórios');
    }
    
    return res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

export default async function Projetos() {
  const repos = await getRepos();

  return (
    <div className="container animate-fade-in">
      <h1 className="page-title">Projetos Desenvolvidos</h1>
      <p className="text-center text-secondary mb-2" style={{ marginBottom: '2rem' }}>
        Aqui estão alguns dos meus repositórios mais recentes buscados dinamicamente através da API do GitHub.
      </p>

      {!repos ? (
        <div className="glass-panel text-center">
          <p>Erro ao carregar projetos da API do GitHub.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {repos.map(repo => (
            <div key={repo.id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--accent)', marginBottom: '0.5rem', wordBreak: 'break-word' }}>
                {repo.name}
              </h3>
              <p className="text-secondary" style={{ flexGrow: 1, marginBottom: '1rem', fontSize: '0.9rem' }}>
                {repo.description || 'Sem descrição fornecida.'}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {repo.language || 'Múltiplas'}
                </span>
                <a 
                  href={repo.html_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                >
                  Ver no GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
