"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Acadêmico', path: '/academico' },
    { name: 'Profissional', path: '/profissional' },
    { name: 'Projetos', path: '/projetos' },
  ];

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link href="/" className="logo">
          Neris<span>.dev</span>
        </Link>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.path}>
              <Link 
                href={link.path} 
                className={`nav-link ${pathname === link.path ? 'active' : ''}`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
