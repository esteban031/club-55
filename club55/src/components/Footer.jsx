import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer-minimal">
      <div className="footer-container">
        <span className="footer-brand">Club +55</span>
        <div className="footer-links-tiny">
          <a href="#nosotros">Sobre Nosotros</a>
          <a href="#contacto">Contacto</a>
          <a href="#ayuda">Ayuda</a>
        </div>
        <span className="footer-copy">&copy; 2026</span>
      </div>
    </footer>
  );
}

export default Footer;