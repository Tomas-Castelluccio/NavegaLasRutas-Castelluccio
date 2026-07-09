import { getFirestore, collection, getDocs, addDoc, query, orderBy, where, Timestamp } from "firebase/firestore";
import app from "./firebaseConfig";

const db = getFirestore(app);

async function fetchFallback(path) {
  const res = await fetch(path);
  return res.json();
}

export async function getProducts() {
  try {
    const q = query(collection(db, "products"), orderBy("id"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.data().id, ...doc.data() }));
  } catch {
    return fetchFallback("/products.json");
  }
}

export async function getProductById(id) {
  try {
    const productsRef = collection(db, "products");
    const snapshot = await getDocs(productsRef);
    const found = snapshot.docs.find((doc) => doc.data().id === Number(id));
    return found ? { id: found.data().id, ...found.data() } : null;
  } catch {
    const data = await fetchFallback("/products.json");
    return data.find((item) => item.id === Number(id)) || null;
  }
}

export async function getProductsByCategory(marca) {
  try {
    const q = query(collection(db, "products"), where("marca", "==", marca), orderBy("id"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.data().id, ...doc.data() }));
  } catch {
    const data = await fetchFallback("/products.json");
    return data.filter((item) => item.marca.toLowerCase() === marca.toLowerCase());
  }
}

export async function getCategories() {
  try {
    const snapshot = await getDocs(collection(db, "products"));
    const marcas = [...new Set(snapshot.docs.map((doc) => doc.data().marca))];
    return marcas.sort();
  } catch {
    const data = await fetchFallback("/products.json");
    return [...new Set(data.map((item) => item.marca))].sort();
  }
}

export async function createOrder(orderData) {
  const docRef = await addDoc(collection(db, "orders"), {
    ...orderData,
    date: Timestamp.now(),
  });
  return docRef.id;
}
