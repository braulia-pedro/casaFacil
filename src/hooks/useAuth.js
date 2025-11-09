import { useEffect, useState } from "react";
import { login, registrar, logout, observarAuth } from "../services/auth";

export function useAuth() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const unsub = observarAuth((user) => {
      setUsuario(user);
      setCarregando(false);
    });
    return () => unsub();
  }, []);

  return {
    usuario,
    carregando,
    login,
    registrar,
    logout
  };
}