import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import InputGroup from "react-bootstrap/InputGroup";
import Card from "react-bootstrap/Card";

// AddMovieForm capture un nouveau film et valide les champs requis avant l'ajout.
export default function AddMovieForm({ onAdd, onCancel }) {
  // onCancel permet de refermer le panneau sans soumettre.
  const [form, setForm] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
    trailer: ""
  });
  const [validated, setValidated] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    const formEl = e.currentTarget;
    e.preventDefault();
    if (!formEl.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }
    onAdd(form);
    setForm({ title: "", description: "", posterURL: "", rating: "", trailer: "" });
    setValidated(false);
  };

  return (
    <Card className="add-section">
      <Card.Body>
        <Card.Title className="h5">Ajouter un film</Card.Title>
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="title">
            <Form.Label>Titre</Form.Label>
            <Form.Control
              name="title"
              type="text"
              placeholder="Ex: Inception"
              value={form.title}
              onChange={handleChange}
              required
            />
            <Form.Control.Feedback type="invalid">
              Le titre est requis.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="description">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              placeholder="Résumé du film…"
              value={form.description}
              onChange={handleChange}
              required
            />
            <Form.Control.Feedback type="invalid">
              La description est requise.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="posterURL">
            <Form.Label>Poster URL</Form.Label>
            <Form.Control
              name="posterURL"
              type="url"
              placeholder="https://…"
              value={form.posterURL}
              onChange={handleChange}
              required
            />
            <Form.Control.Feedback type="invalid">
              Une URL valide est requise.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="trailer">
            <Form.Label>Trailer (URL intégrée)</Form.Label>
            <Form.Control
              name="trailer"
              type="url"
              placeholder="https://www.youtube.com/embed/..."
              value={form.trailer}
              onChange={handleChange}
              required
            />
            <Form.Text>Utilisez un lien d'intégration YouTube ou Vimeo.</Form.Text>
            <Form.Control.Feedback type="invalid">
              Fournissez l'URL de la bande-annonce.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="rating">
            <Form.Label>Note</Form.Label>
            <InputGroup hasValidation>
              <Form.Control
                name="rating"
                type="number"
                step="0.1"
                min="0"
                max="10"
                placeholder="0–10"
                value={form.rating}
                onChange={handleChange}
                required
              />
              <InputGroup.Text>/10</InputGroup.Text>
              <Form.Control.Feedback type="invalid">
                Entrez une note entre 0 et 10.
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>

          {/* Barre d'actions: soumettre ou fermer le formulaire. */}
          <div className="d-flex gap-2">
            <Button variant="primary" type="submit">Ajouter</Button>
            <Button
              variant="outline-secondary"
              type="button"
              onClick={() => onCancel?.()}
            >
              Fermer
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}
