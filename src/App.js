// PART 2 — Define the route table
// - Site-wide <NavBar /> renders on every page
// - <Routes> contains all pages (VendingMachine + 3 snacks + NotFound)


import React from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import VendingMachine from "./components/VendingMachine";
import Soda from "./components/Soda";
import Chips from "./components/Chips";
import Candy from "./components/Candy";
import Cookies from "./components/Cookies"; 
import NotFound from "./components/NotFound";
import "./App.css";


export default function App() {
return (
<>
{/* Site-wide navigation (Further Study asks for this!) */}
<NavBar />


{/* Main route outlet */}
<Routes>
{/* Home: shows the list of snack links */}
<Route path="/" element={<VendingMachine />} />


{/* Individual snacks */}
<Route path="/soda" element={<Soda />} />
<Route path="/chips" element={<Chips />} />
<Route path="/candy" element={<Candy />} />
<Route path="/cookies" element={<Cookies />} />



{/* Fallback for unknown routes */}
<Route path="*" element={<NotFound />} />
</Routes>
</>
);
}