// src/__tests__/card-links.test.js
import "@testing-library/jest-dom";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import App from "../App";

test("card link 'View Soda →' routes to /soda and marks Soda active", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );

  // Click the card button (not the nav link)
  await user.click(screen.getByRole("link", { name: /view soda/i }));

  // We should be on the Soda page
  expect(screen.getByRole("heading", { name: /soda/i })).toBeInTheDocument();

  // And the Soda item in the top nav should be active
  const nav = screen.getByRole("navigation");
  const sodaNav = within(nav).getByRole("link", { name: /^Soda$/i });
  expect(sodaNav).toHaveClass("active");
});
