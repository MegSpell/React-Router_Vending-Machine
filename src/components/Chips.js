import React from "react";
import { Link } from "react-router-dom";

export default function Chips() {
const bg = "/images/chips.jpg";

  return (
    <section className="page-bg" style={{ backgroundImage: `url("${bg}")` }}>
      <div className="glass glass--solid center">
        <h1>Chips 🍟</h1>
        <p>Crunch! Don’t get crumbs in the keyboard.</p>
        <p><Link className="btn" to="/">← Back to Vending Machine</Link></p>
      </div>
    </section>
  );
}
