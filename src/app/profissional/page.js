export const metadata = {
  title: 'Experiência Profissional | Nerisson Silva',
};

export default function Profissional() {
  const experiences = [
    {
      company: 'Tech Solutions Inc.',
      role: 'Desenvolvedor Frontend Pleno',
      period: 'Jan 2023 - Presente',
      description: 'Desenvolvimento e manutenção de aplicações web modernas utilizando React e Next.js. Otimização de performance e implementação de design systems responsivos.',
    },
    {
      company: 'Agência Criativa Digital',
      role: 'Desenvolvedor Web Júnior',
      period: 'Fev 2021 - Dez 2022',
      description: 'Liderança na criação de landing pages e sites corporativos para diversos clientes. Integração com APIs REST e gestão de estado global com Redux.',
    }
  ];

  return (
    <div className="container animate-fade-in">
      <h1 className="page-title">Experiência Profissional</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {experiences.map((exp, i) => (
          <div key={i} className="glass-panel" style={{ borderLeft: '4px solid var(--accent)' }}>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              {exp.role}
            </h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent)', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 600 }}>{exp.company}</span>
              <span>{exp.period}</span>
            </div>
            <p className="text-secondary">{exp.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
