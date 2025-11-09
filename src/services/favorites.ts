import { db } from "./firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";

// 🔹 Interface para os favoritos de um usuário
export interface Favoritos {
  lista: string[]; // IDs dos imóveis
}

// 🔹 Adiciona ou remove um imóvel da lista de favoritos do usuário
export async function toggleFavorito(
  uid: string,
  imovelId: string
): Promise<string[]> {
  const ref = doc(db, "favoritos", uid);
  const snap = await getDoc(ref);

  let favoritos: string[] = snap.exists() ? (snap.data().lista as string[]) : [];

  if (favoritos.includes(imovelId)) {
    favoritos = favoritos.filter((id) => id !== imovelId);
  } else {
    favoritos.push(imovelId);
  }

  await setDoc(ref, { lista: favoritos });

  return favoritos;
}
