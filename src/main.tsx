import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "@/App";
import { loadDictionary } from "@/i18n";
import { requiredLocales } from "@/lib/page-metadata";
import "@/styles/fonts";
import "@/styles/globals.css";

const container = document.getElementById("root");
if (!container) throw new Error("Missing #root element");

void Promise.all(requiredLocales(window.location.pathname).map(loadDictionary)).then(() => {
  const app = (
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );

  // Production pages are prerendered; the dev server serves an empty shell.
  if (container.firstElementChild) {
    hydrateRoot(container, app);
  } else {
    createRoot(container).render(app);
  }
});
