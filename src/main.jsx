import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/base.css";
import "./styles/header.css";
import "./styles/buttons.css";
import "./styles/hero.css";
import "./styles/patterns.css";
import "./styles/cards.css";
import "./styles/sections.css";
import "./styles/backtotop.css";
import "./styles/responsive.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
