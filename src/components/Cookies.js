// src/components/Cookies.js
// --------------------------
// New snack component built from the “YourSnack” pattern.
// Shows a headline, description, and link back to the vending machine.

import React from "react";
import { Link } from "react-router-dom";

export default function Cookies() {
const bg = "/images/cookies.jpg";




  return (
    <section className="page-bg" style={{ backgroundImage: `url("${bg}")` }}>
      <div className="glass glass--solid center">
        <h1>Cookies 🍪</h1>
        <p>Warm, gooey, and full of chocolate chips!</p>
        <p><Link className="btn" to="/">← Back to Vending Machine</Link></p>
      </div>
    </section>
  );
}
