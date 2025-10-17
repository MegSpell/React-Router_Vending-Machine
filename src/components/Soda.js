import React from "react";
import { Link } from "react-router-dom";

export default function Soda() {
const bg = "/images/sodacans.jpg";
  return (
    <section className="page-bg" style={{ backgroundImage: `url("${bg}")` }}>
      <div className="glass glass--solid center">
        <h1>Soda 🥤</h1>
        <p>**psssst** … hear that fizz? Ice cold and refreshing.</p>
        <p><Link className="btn" to="/">← Back to Vending Machine</Link></p>
      </div>
    </section>
  );
}
