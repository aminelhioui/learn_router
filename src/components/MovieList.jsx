import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import MovieCard from "./MovieCard.jsx";

// MovieList orchestre l'affichage de la grille de cartes en fonction des filtres actifs.
export default function MovieList({ movies }) {
  if (!movies?.length) return <p className="empty">Aucun film ne correspond aux filtres.</p>;
  return (
    <Row xs={1} sm={2} md={3} lg={4} className="g-3">
      {movies.map((m) => (
        <Col key={m.id}>
          <MovieCard movie={m} />
        </Col>
      ))}
    </Row>
  );
}
