// PART 3 — Site-wide nav using NavLink
// - NavLink gives us an automatic `isActive` prop for styling
// - The duplicate links (Further Study) live here so they appear on every page


import React from "react";
import { NavLink } from "react-router-dom";


export default function NavBar() {
return (
<nav className="nav">
<NavLink to="/" className={({ isActive }) => (isActive ? "active" : undefined)}>
Home
</NavLink>
<NavLink to="/soda" className={({ isActive }) => (isActive ? "active" : undefined)}>
Soda
</NavLink>
<NavLink to="/chips" className={({ isActive }) => (isActive ? "active" : undefined)}>
Chips
</NavLink>
<NavLink to="/candy" className={({ isActive }) => (isActive ? "active" : undefined)}>
Candy
</NavLink>
<NavLink to="/cookies" className={({ isActive }) => (isActive ? "active" : undefined)}>
  Cookies
</NavLink>
</nav>
);
}