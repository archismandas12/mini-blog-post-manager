/**
 * main.tsx - Application entry point.
 *
 * Mounts the React app to the #root div in index.html
 * and imports the global stylesheet (which bootstraps TailwindCSS v4).
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
