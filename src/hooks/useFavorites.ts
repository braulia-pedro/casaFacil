import { useState } from "react";
import { toggleFavorito } from "../services/favorites";

export function useFavorites(uid?: string) {
  const [favoritos, setFavoritos] = useState<string[]>([]);

  async function alternar(id: string) {
    if (!uid) return; // não tenta atualizar se não houver uid
    const lista = await toggleFavorito(uid, id);
    setFavoritos(lista);
  }

  return { favoritos, alternar };
}
