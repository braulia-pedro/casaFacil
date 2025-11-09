import { useEffect, useState } from "react";
import { getImoveis, Imovel } from "../services/imoveis";

export function useProperties() {
  const [lista, setLista] = useState<Imovel[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await getImoveis();
        setLista(dados);
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  return { lista, loading };
}
