import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

describe("App routing", () => {
  it("affiche le catalogue sur la route racine", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: /cinéma app/i })
    ).toBeInTheDocument();
  });

  it("redirige vers 404 pour une route inconnue", async () => {
    render(
      <MemoryRouter initialEntries={["/does-not-exist"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/Page introuvable/i)
    ).toBeInTheDocument();
  });
});
