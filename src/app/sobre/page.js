export const metadata = {
  title: 'Sobre | Nerisson Silva',
};

export default function Sobre() {
  const technologies = [
    { name: 'React', description: 'Biblioteca central para construção da interface de usuário.' },
    { name: 'Next.js', description: 'Framework React utilizando o App Router para renderização e rotas.' },
    { name: 'Vanilla CSS', description: 'Design premium implementado através de CSS puro com variáveis e glassmorphism.' },
    { name: 'GitHub API (Fetch API)', description: 'Integração para requisitar dados com Server/Client Components.' },
    { name: 'Vercel', description: 'Hospedagem e deploy contínuos integrados ao Next.js.' },
  ];

  return (
    <div className="container animate-fade-in">
      <h1 className="page-title">Sobre Mim e Este Projeto</h1>
      
      <div className="glass-panel" style={{ marginBottom: '2rem' }}>
        <h2 className="section-title" style={{ marginTop: 0 }}>Apresentação</h2>
        <p className="text-secondary" style={{ marginBottom: '1rem' }}>
          Olá, meu nome é Nerisson. Desenvolvi este portfólio para demonstrar 
          minhas habilidades em desenvolvimento web frontend, focando em performace, 
          acessibilidade e um design inovador.
        </p>
        <p className="text-secondary">
          Abaixo, detalho as tecnologias e módulos escolhidos para a construção deste aplicativo web.
        </p>
      </div>

      <div className="glass-panel">
        <h2 className="section-title" style={{ marginTop: 0 }}>Tecnologias Utilizadas</h2>
        <ul style={{ listStylePosition: 'inside', color: 'var(--text-secondary)' }}>
          {technologies.map((tech, i) => (
            <li key={i} style={{ marginBottom: '1rem' }}>
              <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{tech.name}</span>: {tech.description}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
