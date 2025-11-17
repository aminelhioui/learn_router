import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

// MovieCard présente les informations clés d'un film via une carte responsive.
// L'intégralité de la carte est cliquable et mène vers la route détail pour offrir un flux naturel.
export default function MovieCard({ movie }) {
  const { title, description, posterURL, rating } = movie;

  // Le Link enveloppe la carte afin de conserver le focus/hover natif de React Router.
  return (
    <Link to={`/movies/${movie.id}`} className="movie-card-link">
      <Card className="h-100 shadow-sm">
        {posterURL && (
          <Card.Img
            variant="top"
            src={posterURL}
            alt={title}
            className="card-img-top"
          />
        )}
        <Card.Body>
          <Card.Title className="h5">{title}</Card.Title>
          <Card.Text className="card-description">
            {description?.length > 140 ? description.slice(0, 140) + "…" : description}
          </Card.Text>
          <hr className="hr-soft" />
          <Card.Text className="fw-semibold m-0">Note: {rating}/10</Card.Text>
        </Card.Body>
      </Card>
    </Link>
  );
}
