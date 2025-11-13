import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import AppRouter from "./AppRouter";
import { ThemeContextProvider } from "./context/ThemeContext";
import "./styles.css";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);

root.render(
  <React.StrictMode>
    <ThemeContextProvider>
      <AppRouter />
    </ThemeContextProvider>
  </React.StrictMode>
);