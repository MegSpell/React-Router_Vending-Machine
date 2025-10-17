// src/__tests__/smoke.test.js
import "@testing-library/jest-dom";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

test("renders home heading and nav links", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );

  // heading on the home page
  expect(
    screen.getByRole("heading", { name: /vending machine/i })
  ).toBeInTheDocument();

  // scope to the <nav> so we only look at top links (not the cards)
  const nav = screen.getByRole("navigation");
  expect(within(nav).getByRole("link", { name: /^Home$/i })).toBeInTheDocument();
  expect(within(nav).getByRole("link", { name: /^Soda$/i })).toBeInTheDocument();
  expect(within(nav).getByRole("link", { name: /^Chips$/i })).toBeInTheDocument();
  expect(within(nav).getByRole("link", { name: /^Candy$/i })).toBeInTheDocument();
  expect(within(nav).getByRole("link", { name: /^Cookies$/i })).toBeInTheDocument();
});
