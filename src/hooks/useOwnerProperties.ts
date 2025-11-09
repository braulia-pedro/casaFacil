import { useEffect, useState } from "react";
import { getOwnerProperties } from "../services/ownerProperties";
import { Imovel } from "../services/imoveis"; // importa o tipo base dos imóveis


export function useOwnerProperties(uid?: string) {
  const [lista, setLista] = useState<Imovel[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!uid) return;

    async function carregar() {
      try {
        const dados = await getOwnerProperties(uid!);
        setLista(dados);
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, [uid]);

  return { lista, loading };
}
