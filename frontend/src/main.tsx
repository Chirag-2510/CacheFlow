import React from "react";
import ReactDOM from "react-dom/client";

import "./styles/globals.css";

import App from "./App";

import { UIEventProvider } from "./context/UIEventContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <UIEventProvider>
      <App />
    </UIEventProvider>
  </React.StrictMode>
);