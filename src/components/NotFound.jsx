import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import { Link, useLocation } from "react-router-dom";

// NotFound gère les routes inconnues (erreur 404) et propose un retour guidé.
export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <Container className="container-app">
      <section className="panel text-center">
        <p className="text-uppercase text-white-50 mb-2">Erreur 404</p>
        <h1 className="h3 text-white">Page introuvable</h1>
        <p className="text-white-50 mb-4">
          L'URL <code>{pathname}</code> n'existe pas ou plus. Utilisez le bouton ci-dessous pour revenir à l'accueil.
        </p>
        <Button as={Link} to="/" variant="primary">
          Revenir à l'accueil
        </Button>
      </section>
    </Container>
  );
}
