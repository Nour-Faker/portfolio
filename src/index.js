import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/site.css";
import App from "./App";
import { profile } from "./data/portfolio";

function initAnalytics() {
  const goat = profile.analytics?.goatcounter?.trim();
  if (goat) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${goat}.goatcounter.com/count`;
    document.head.appendChild(s);
  }
}

initAnalytics();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
