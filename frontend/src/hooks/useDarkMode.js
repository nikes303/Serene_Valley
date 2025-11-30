// src/hooks/useDarkMode.js

import { useContext } from "react";
import { DarkModeContext } from "@/contexts/DarkModeContext";

export function useDarkMode() {
  const context = useContext(DarkModeContext);
  if (context === undefined) {
    throw new Error("DarkModeContext was used outside of the DarkModeProvider");
  }
  return context;
}
