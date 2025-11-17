import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

// Filter contrôle la recherche par titre et la note minimale à appliquer à la liste.
export default function Filter({ titleQuery, onTitleChange, minRating, onRatingChange }) {
  return (
    <div className="filter-section">
      <Form>
        <Row className="g-3">
          <Col md={8}>
            <Form.Group controlId="filterTitle">
              <Form.Label>Filtrer par titre</Form.Label>
              <Form.Control
                type="text"
                placeholder="Rechercher…"
                value={titleQuery}
                onChange={(e) => onTitleChange(e.target.value)}
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group controlId="filterRating">
              <Form.Label>Note minimale</Form.Label>
              <Form.Control
                type="number"
                min="0"
                max="10"
                step="1"
                placeholder="0–10"
                value={minRating}
                onChange={(e) => onRatingChange(e.target.value)}
              />
            </Form.Group>
          </Col>
        </Row>
      </Form>
    </div>
  );
}
