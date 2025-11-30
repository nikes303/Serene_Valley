// src/main.jsx - TEMPORARY CHANGE
import React from "react";
import ReactDOM from "react-dom/client";
// import App from './App.jsx'
import App from "@/App"; // ← Use minimal version temporarily
import "@/styles/GlobalStyles";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
