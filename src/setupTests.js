// src/setupTests.js
import "@testing-library/jest-dom";

// Filter noisy RR v7 future-flag warnings (harmless in tests)
const origWarn = console.warn;
console.warn = (...args) => {
  if (typeof args[0] === "string" && args[0].includes("React Router Future Flag Warning")) return;
  origWarn(...args);
};
