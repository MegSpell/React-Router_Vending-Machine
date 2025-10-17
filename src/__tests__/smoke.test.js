import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import App from "../App";


test("renders nav and vending machine", () => {
render(
<BrowserRouter>
<App />
</BrowserRouter>
);
expect(screen.getByText(/Vending Machine/i)).toBeInTheDocument();
expect(screen.getByRole("link", { name: /Soda/i })).toBeInTheDocument();
});