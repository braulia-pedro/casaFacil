import { db } from "./firebase";
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  DocumentData,
  QueryDocumentSnapshot,
} from "firebase/firestore";

// 🔹 Interface para tipar os imóveis
export interface Imovel {
  id?: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  imageUrl: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: string;
  description: string;
  amenities: string[];
  isFavorite: boolean;
  available: boolean;
  createdAt?: Date | null;
}

// 🔹 Buscar todos os imóveis
export async function getImoveis(): Promise<Imovel[]> {
  const ref = collection(db, "imoveis");
  const snapshot = await getDocs(ref);
  return snapshot.docs.map(
    (d: QueryDocumentSnapshot<DocumentData>) =>
      ({ id: d.id, ...d.data() } as Imovel)
  );
}

// 🔹 Buscar imóvel por ID
export async function getImovelById(id: string): Promise<Imovel | null> {
  const ref = doc(db, "imoveis", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Imovel;
}

// 🔹 Criar novo imóvel
export async function criarImovel(data: Omit<Imovel, "id">) {
  const ref = collection(db, "imoveis");
  return await addDoc(ref, data);
}

// 🔹 Atualizar imóvel existente
export async function atualizarImovel(id: string, data: Partial<Imovel>) {
  const ref = doc(db, "imoveis", id);
  return await updateDoc(ref, data);
}

// 🔹 Deletar imóvel
export async function deletarImovel(id: string) {
  const ref = doc(db, "imoveis", id);
  return await deleteDoc(ref);
}
