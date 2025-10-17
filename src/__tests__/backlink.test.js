// src/__tests__/backlink.test.js
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import App from "../App";

test("back link returns to home", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={["/cookies"]}>
      <App />
    </MemoryRouter>
  );

  await user.click(screen.getByRole("link", { name: /back to vending machine/i }));
  expect(screen.getByRole("heading", { name: /vending machine/i })).toBeInTheDocument();
});
