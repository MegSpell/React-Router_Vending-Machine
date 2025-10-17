// src/__tests__/navigation.test.js
import "@testing-library/jest-dom";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import App from "../App";

test("clicking Cookies in nav navigates to Cookies page", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );

  const nav = screen.getByRole("navigation");
  await user.click(within(nav).getByRole("link", { name: /^Cookies$/i }));

  expect(screen.getByRole("heading", { name: /cookies/i })).toBeInTheDocument();
});
