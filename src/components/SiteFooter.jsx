import Container from "react-bootstrap/Container";

// SiteFooter propose un pied de page concis avec des informations de contact.
export default function SiteFooter() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <Container className="d-flex flex-column flex-lg-row justify-content-between align-items-center gap-3">
        <div>
          <span className="fw-semibold text-white">Cinéma Club</span>
          <span className="text-white-50 ms-2">Votre cinémathèque personnalisée</span>
        </div>
        <div className="d-flex align-items-center gap-3 footer-links">
          <a className="text-white-50" href="mailto:contact@cinemaclub.app">contact@cinemaclub.app</a>
          <a className="text-white-50" href="https://www.imdb.com/" target="_blank" rel="noreferrer">IMDB</a>
          <a className="text-white-50" href="https://www.allocine.fr/" target="_blank" rel="noreferrer">AlloCiné</a>
        </div>
        <div className="text-white-50">© {currentYear} Cinéma Club</div>
      </Container>
    </footer>
  );
}
