import { db } from "./firebase";
import { Imovel } from "./imoveis";

import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

// 🔹 Interface representando um imóvel

// 🔹 Buscar imóveis de um proprietário específico
export async function getOwnerProperties(uid: string): Promise<Imovel[]> {
  const ref = collection(db, "imoveis");
  const q = query(ref, where("ownerUID", "==", uid));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Imovel));
}

// 🔹 Adicionar novo imóvel de proprietário
export async function addOwnerProperty(data: Imovel) {
  const ref = collection(db, "imoveis");
  return await addDoc(ref, data);
}

// 🔹 Atualizar imóvel do proprietário
export async function updateOwnerProperty(id: string, data: Partial<Imovel>) {
  const ref = doc(db, "imoveis", id);
  return await updateDoc(ref, data);
}

// 🔹 Excluir imóvel do proprietário
export async function deleteOwnerProperty(id: string) {
  const ref = doc(db, "imoveis", id);
  return await deleteDoc(ref);
}
