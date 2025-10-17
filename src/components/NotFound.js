// PART 5 — 404 fallback. Helps practice unknown route behavior.


import React from "react";
import { Link } from "react-router-dom";


export default function NotFound() {
return (
<main className="container center">
<h1>404</h1>
<p>That snack fell behind the spiral. Try the home page.</p>
<p><Link className="btn" to="/">← Back to Vending Machine</Link></p>
</main>
);
}