// src/__tests__/card-links-all.test.js
import "@testing-library/jest-dom";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import App from "../App";

const cases = [
  { snack: "Soda" },
  { snack: "Chips" },
  { snack: "Candy" },
  { snack: "Cookies" },
];

test.each(cases)("card link 'View %s →' routes correctly and activates nav", async ({ snack }) => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );

  // Click the card button (ignore the arrow glyph)
  await user.click(screen.getByRole("link", { name: new RegExp(`view\\s+${snack}`, "i") }));

  // Heading should contain the snack name (emoji ok)
  expect(screen.getByRole("heading", { name: new RegExp(snack, "i") })).toBeInTheDocument();

  // Nav item for that snack should be active
  const nav = screen.getByRole("navigation");
  expect(within(nav).getByRole("link", { name: new RegExp(`^${snack}$`, "i") }))
    .toHaveClass("active");
});
