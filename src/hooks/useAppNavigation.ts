import { useState } from "react";

// 🔹 Tipos possíveis de view e appState
type ViewType = "list" | "detail" | "form"; // ajuste conforme suas telas
type AppStateType = "splash" | "loading" | "ready"; // ajuste conforme seu app

export function useAppNavigation() {
  const [view, setView] = useState<ViewType>("list");
  const [appState, setAppState] = useState<AppStateType>("splash");

  return {
    view,
    setView,
    appState,
    setAppState,
  };
}
