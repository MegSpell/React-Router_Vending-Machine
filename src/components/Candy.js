import React from "react";
import { Link } from "react-router-dom";

export default function Candy() {
const bg = "/images/candy.jpg";

  return (
    <section className="page-bg" style={{ backgroundImage: `url("${bg}")` }}>
      <div className="glass glass--solid center">
        <h1>Candy 🍬</h1>
        <p>Sweet boost unlocked. Code energy +5.</p>
        <p><Link className="btn" to="/">← Back to Vending Machine</Link></p>
      </div>
    </section>
  );
}
