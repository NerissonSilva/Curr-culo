import Link from 'next/link';

export default function Home() {
  return (
    <div className="container animate-fade-in">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
        <h1 className="page-title" style={{ fontSize: '4rem', marginBottom: '1rem' }}>
          Olá, eu sou Nerisson Silva.
        </h1>
        <p className="text-secondary" style={{ fontSize: '1.2rem', maxWidth: '600px', marginBottom: '2rem' }}>
          Desenvolvedor de Software focado em criar experiências incríveis e aplicações web modernas. Bem-vindo ao meu portfólio.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/projetos" className="btn-primary">
            Ver meus Projetos
          </Link>
          <Link href="/sobre" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--accent)', color: 'var(--accent)' }}>
            Mais sobre mim
          </Link>
        </div>
      </div>
    </div>
  );
}
