import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Button from "react-bootstrap/Button";
import { Link, useLocation } from "react-router-dom";

// SiteNavbar fournit un en-tête fixe et clair pour naviguer dans l'application.
export default function SiteNavbar({ onAddClick }) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <Navbar expand="lg" className="navbar-custom" sticky="top">
      <Container className="d-flex align-items-center">
        <Navbar.Brand as={Link} to="/" className="fw-bold text-white">
          Cinéma Club
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            {isHome ? (
              <>
                <Nav.Link href="#filters" className="text-white-50">Filtres</Nav.Link>
                <Nav.Link href="#movies" className="text-white-50">Catalogue</Nav.Link>
                <Button
                  variant="primary"
                  size="sm"
                  className="ms-lg-3 mt-3 mt-lg-0"
                  onClick={() => onAddClick?.()}
                >
                  Ajouter un film
                </Button>
              </>
            ) : (
              <Button
                as={Link}
                to="/"
                variant="outline-light"
                size="sm"
                className="ms-lg-3 mt-3 mt-lg-0"
              >
                Accueil
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
