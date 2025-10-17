// PART 1 — App bootstrapping with BrowserRouter
// - This mounts <App /> and enables routing across the app.
// - We import BrowserRouter once here to make Routes available inside App.


import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
<React.StrictMode>
<BrowserRouter>
<App />
</BrowserRouter>
</React.StrictMode>
);