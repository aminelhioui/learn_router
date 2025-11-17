import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import { Link, useParams, useLocation, Navigate } from "react-router-dom";

// MovieDetails affiche la fiche complète et la bande-annonce intégrée d'un film sélectionné.
export default function MovieDetails({ movies }) {
  const { movieId } = useParams();
  const location = useLocation();
  const movie = movies?.find((m) => String(m.id) === String(movieId));
  const poster = movie?.posterURL ?? movie?.posterUrl ?? "";
  const trailer = movie?.trailer ?? "";
  const description = movie?.description ?? "Description indisponible.";

  if (!movie) {
    // Si l'ID est inconnu on délègue l'affichage à la route /404 via Navigate.
    return <Navigate to="/404" replace state={{ from: location.pathname }} />;
  }

  return (
    <Container className="container-app">
      <Button as={Link} to="/" variant="outline-light" className="mb-4">
        ← Retour à l'accueil
      </Button>

      <section className="panel movie-detail">
        <Row className="g-4 align-items-start">
          <Col lg={5}>
            {poster && (
              <img
                src={poster}
                alt={movie.title}
                className="img-fluid rounded shadow"
              />
            )}
            <div className="mt-3 d-flex flex-wrap gap-2">
              <Badge bg="secondary">Note : {movie.rating}/10</Badge>
              <Badge bg="dark">#{movie.id}</Badge>
            </div>
          </Col>
          <Col lg={7}>
            <header className="mb-4">
              <h1 className="h3 text-white">{movie.title}</h1>
              <p className="text-white-50 mb-0">{description}</p>
            </header>
            <div className="movie-trailer ratio ratio-16x9">
              {trailer ? (
                <iframe
                  src={trailer}
                  title={`Bande-annonce ${movie.title}`}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <div className="d-flex align-items-center justify-content-center text-white-50">
                  Bande-annonce indisponible.
                </div>
              )}
            </div>
          </Col>
        </Row>
      </section>
    </Container>
  );
}
