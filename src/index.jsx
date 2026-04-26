import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App.jsx";
import "./styles/global.css";

// This is the React entry file.
// It mounts the main App component into the HTML element with id="root".
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
