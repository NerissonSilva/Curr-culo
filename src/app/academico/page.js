export const metadata = {
  title: 'Experiência Acadêmica | Nerisson Silva',
};

export default function Academico() {
  const experiences = [
    {
      institution: 'Universidade Federal Tecnológica',
      course: 'Bacharelado em Ciência da Computação',
      period: '2018 - 2022',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae tortor a orci sollicitudin facilisis. Curabitur vel accumsan ligula. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.'
    },
    {
      institution: 'Instituto de Tecnologia Online',
      course: 'Especialização em Desenvolvimento Web Avançado',
      period: '2023 - 2024',
      description: 'Suspendisse potenti. Nam non felis eu erat rhoncus varius in id tellus. Vestibulum suscipit justo id vehicula pharetra. Aenean in facilisis sem.'
    }
  ];

  return (
    <div className="container animate-fade-in">
      <h1 className="page-title">Experiência Acadêmica</h1>
      
      <div style={{ display: 'grid', gap: '2rem' }}>
        {experiences.map((exp, i) => (
          <div key={i} className="glass-panel">
            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              {exp.course}
            </h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent)', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 600 }}>{exp.institution}</span>
              <span>{exp.period}</span>
            </div>
            <p className="text-secondary">{exp.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
