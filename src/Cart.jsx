import { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { doc, getDoc, updateDoc, arrayRemove, arrayUnion } from "firebase/firestore";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const fetchCart = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setCartItems(docSnap.data().products || []);
      }
    };

    fetchCart();
  }, []);

  const updateCart = async (updatedItems) => {
    const user = auth.currentUser;
    if (!user) return;

    const docRef = doc(db, "users", user.uid);
    await updateDoc(docRef, { products: updatedItems });
    setCartItems(updatedItems);
  };

  const increment = (index) => {
    const updated = [...cartItems];
    updated[index].quantity += 1;
    updateCart(updated);
  };

  const decrement = (index) => {
    const updated = [...cartItems];
    if (updated[index].quantity > 1) updated[index].quantity -= 1;
    updateCart(updated);
  };

  const removeItem = (index) => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    updateCart(updated);
  };

  if (cartItems.length === 0) return <p className="p-10">Cart is empty</p>;

  return (
    <div className="p-10">
      {cartItems.map((item, idx) => (
        <div key={idx} className="flex items-center justify-between p-4 bg-white rounded shadow mb-2">
          <div>
            <p>{item.name}</p>
            <p>${item.price}</p>
            <p>Qty: {item.quantity}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => increment(idx)} className="bg-green-500 text-white px-2 rounded">+</button>
            <button onClick={() => decrement(idx)} className="bg-yellow-500 text-white px-2 rounded">-</button>
            <button onClick={() => removeItem(idx)} className="bg-red-500 text-white px-2 rounded">x</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cart;
