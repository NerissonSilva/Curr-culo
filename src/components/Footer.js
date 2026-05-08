export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer animate-fade-in">
      <div className="container">
        <p>© {year} Nerisson Silva. Construído com React e Next.js.</p>
      </div>
    </footer>
  );
}
