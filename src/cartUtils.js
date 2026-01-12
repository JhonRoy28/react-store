import { doc, getDoc, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "./firebase";

export async function addToCart(userId, product) {
  const userDocRef = doc(db, "users", userId);
  const docSnap = await getDoc(userDocRef);

  if (!docSnap.exists()) {
    throw new Error("User document does not exist!");
  }

  // Option 1: Add product to array (simple version, may allow duplicates)
  await updateDoc(userDocRef, {
    products: arrayUnion({ ...product, quantity: 1 })
  });
}
