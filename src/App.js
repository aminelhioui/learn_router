import { useEffect, useMemo, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Collapse from "react-bootstrap/Collapse";

import MovieList from "./components/MovieList.jsx";
import Filter from "./components/Filter.jsx";
import AddMovieForm from "./components/AddMovieForm.jsx";
import MovieDetails from "./components/MovieDetails.jsx";
import movieData from "./data/movieData.jsx";
import SiteNavbar from "./components/SiteNavbar.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import NotFound from "./components/NotFound.jsx";
import "./App.css";

// App orchestre les films, les filtres et la persistance locale de l'application.
const findSeedMovie = (id) => (movieData || []).find((seed) => String(seed.id) === String(id));

const normalize = (movie = {}) => {
  const seed = findSeedMovie(movie.id);
  const source = { ...seed, ...movie };
  return {
    id: source.id,
    title: source.title ?? "Titre inconnu",
    description: source.description ?? "Description indisponible.",
    posterURL: source.posterURL ?? source.posterUrl ?? "",
    rating: source.rating ?? source.rate ?? 0,
    trailer: source.trailer ?? ""
  };
};

export default function App() {
  const [movies, setMovies] = useState((movieData || []).map(normalize));
  const [titleQuery, setTitleQuery] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [showForm, setShowForm] = useState(false);
  // hasHydrated évite d'écraser le contenu localStorage avant la première lecture.
  const [hasHydrated, setHasHydrated] = useState(false);

  // Ouvre le formulaire et le met au focus visuel pour l'utilisateur.
  const focusAddForm = () => {
    setShowForm(true);
    if (typeof window === "undefined") return;
    window.requestAnimationFrame(() => {
      document.getElementById("add-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  // Ajoute un film après validation basique des champs obligatoires et de la note.
  const addMovie = (newMovie) => {
    if (
      !newMovie.title?.trim() ||
      !newMovie.description?.trim() ||
      !newMovie.posterURL?.trim() ||
      !newMovie.trailer?.trim()
    ) return;
    const ratingNum = Number(newMovie.rating);
    if (Number.isNaN(ratingNum) || ratingNum < 0 || ratingNum > 10) return;
    setMovies((prev) => {
      const cryptoApi = typeof window !== "undefined" ? window.crypto : null;
      const nextId = typeof cryptoApi?.randomUUID === "function"
        ? cryptoApi.randomUUID()
        : `${Date.now()}-${prev.length}`;
      return [
        ...prev,
        {
          ...newMovie,
          id: nextId,
          rating: ratingNum,
          title: newMovie.title.trim(),
          description: newMovie.description.trim(),
          posterURL: newMovie.posterURL.trim(),
          trailer: newMovie.trailer.trim()
        }
      ];
    });
  };

  // Filtre les films côté client selon le titre et la note choisie par l'utilisateur.
  const filteredMovies = useMemo(() => {
    const q = titleQuery.trim().toLowerCase();
    return movies.filter((m) => {
      const byTitle = q === "" || m.title.toLowerCase().includes(q);
      const byRating = Number(m.rating) >= Number(minRating || 0);
      return byTitle && byRating;
    });
  }, [movies, titleQuery, minRating]);

  // Charger depuis localStorage au montage pour garder l'historique entre sessions.
  useEffect(() => {
    const saved = localStorage.getItem("movies");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setMovies(parsed.map(normalize));
      } catch {}
    }
    setHasHydrated(true);
  }, []);

  // Sauvegarder à chaque modification pour ne pas perdre la sélection.
  useEffect(() => {
    if (!hasHydrated) return;
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies, hasHydrated]);

  // Déclare l'image de fond via une variable CSS pour éviter la résolution webpack
  // et permettre un fallback automatique (voir App.css body::before).
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.setProperty("--app-bg", "url(/cinema.jpg)");
    }
  }, []);


  return (
    <div className="app-shell" id="top">
      <SiteNavbar onAddClick={focusAddForm} />
      <main className="app-main">
        {/*
          Les routes sont limitées et explicites afin que chaque écran puisse exprimer
          ses propres dépendances :
            - "/"      ➜ catalogue + formulaires
            - "/movies/:movieId" ➜ fiche détaillée avec bande-annonce
            - "*"      ➜ garde-fou pour toute URL inconnue.
        */}
        <Routes>
          <Route
            path="/"
            element={(
              <Container className="container-app">
                <header className="text-center mb-5">
                  <h1 className="app-title">Cinéma App</h1>
                  <p className="app-subtitle">Gérez vos films favoris, filtrez et ajoutez des titres.</p>
                </header>

                <section className="panel mb-4" id="filters">
                  <Filter
                    titleQuery={titleQuery}
                    onTitleChange={setTitleQuery}
                    minRating={minRating}
                    onRatingChange={setMinRating}
                  />
                </section>

                <section className="mb-4" id="movies">
                  <Row className="mb-3 align-items-center">
                    <Col><h2 className="h5 m-0 text-white">Mes films préférés</h2></Col>
                  </Row>

                  <Collapse in={showForm}>
                    <div>
                      <div className="panel mb-4" id="add-form">
                        <AddMovieForm
                          onAdd={(movie) => { addMovie(movie); setShowForm(false); }}
                          onCancel={() => setShowForm(false)}
                        />
                      </div>
                    </div>
                  </Collapse>

                  <MovieList movies={filteredMovies} />
                </section>
              </Container>
            )}
          />
          <Route
            path="/movies/:movieId"
            element={<MovieDetails movies={movies} />}
          />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  );
}
