// PART 4 — The landing page that lists snacks with links
// - Clicking a snack updates the URL and shows its component
// - Keep styling light; concentrate on link -> route behavior
import React from "react";
import { Link } from "react-router-dom";

export default function VendingMachine() {
  // Unsplash vending machine hero image
  const hero = "/images/vendingmachine.jpg";

  return (
    <>
      <header
        className="center"
        style={{
          backgroundImage: `url(${hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          textShadow: "0 2px 12px rgba(0,0,0,.7)",
        }}
      >
        <div className="container" style={{ padding: "4.5rem 1rem" }}>
          <h1 style={{ margin: 0 }}>Vending Machine</h1>
          <p style={{ marginTop: ".5rem" }}>
            Pick a snack to see it inside the machine.
          </p>
        </div>
      </header>

      <main className="container">
        <div className="grid">
          <div className="card">
            <h3>Soda</h3>
            <p>Refreshing and fizzy.</p>
            <Link className="btn" to="/soda">View Soda →</Link>
          </div>

          <div className="card">
            <h3>Chips</h3>
            <p>Salty and crunchy.</p>
            <Link className="btn" to="/chips">View Chips →</Link>
          </div>

          <div className="card">
            <h3>Candy</h3>
            <p>Sweet pick-me-up.</p>
            <Link className="btn" to="/candy">View Candy →</Link>
          </div>

          <div className="card">
            <h3>Cookies</h3>
            <p>Freshly baked perfection.</p>
            <Link className="btn" to="/cookies">View Cookies →</Link>
          </div>
        </div>


      </main>
    </>
  );
}
