// src/__tests__/routing-extras.test.js
import "@testing-library/jest-dom";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

test("unknown route shows 404", () => {
  render(
    <MemoryRouter initialEntries={["/nope"]}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText(/^404$/)).toBeInTheDocument();
});

test("active nav link highlights on /chips", () => {
  render(
    <MemoryRouter initialEntries={["/chips"]}>
      <App />
    </MemoryRouter>
  );
  const nav = screen.getByRole("navigation");
  const chips = within(nav).getByRole("link", { name: /^Chips$/i });
  expect(chips).toHaveClass("active");
});
