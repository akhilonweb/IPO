import { Link } from 'react-router-dom';

interface HeaderProps {
  backLink?: boolean;
}

export default function Header({ backLink }: HeaderProps) {
  return (
    <header className="site-header">
      <Link to="/" className="logo" aria-label="IPO Library home">
        LOGO
      </Link>
      <nav className="site-nav">
        {backLink && (
          <Link to="/" className="back-link">
            ← All IPOs
          </Link>
        )}
        <a href="#about">About</a>
        <a href="#library">Library</a>
        <a href="#contact" className="pill-btn solid contact-btn">
          Contact
        </a>
      </nav>
    </header>
  );
}
