import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./index.css";

const root = document.getElementById("root");
if (!root) throw new Error("#root element missing from index.html");

hydrateRoot(
  root,
  <StrictMode>
    <App />
  </StrictMode>,
);
