import { auth, db } from "./firebase";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

function Products() {
  const products = [
    { id: 1, name: "Product 1", price: 10 },
    { id: 2, name: "Product 2", price: 20 },
    { id: 3, name: "Product 3", price: 30 },
  ];

  const handleAddToCart = async (product) => {
    const userId = auth.currentUser?.uid;
    if (!userId) {
      alert("You must be logged in to add to cart!");
      return;
    }

    const cartRef = doc(db, "carts", userId);
    const cartSnap = await getDoc(cartRef);

    let newProduct = { ...product, quantity: 1 };

    if (cartSnap.exists()) {
      const cartData = cartSnap.data();
      const productsInCart = cartData.products || [];

      // Check if product is already in cart
      const existing = productsInCart.find((p) => p.id === product.id);

      if (existing) {
        existing.quantity += 1; // Increment quantity
      } else {
        productsInCart.push(newProduct); // Add new product
      }

      await updateDoc(cartRef, { products: productsInCart });
    } else {
      // Cart doesn't exist yet, create it
      await setDoc(cartRef, { products: [newProduct] });
    }

    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <div key={product.id} className="bg-white p-4 rounded shadow">
          <div className="h-40 bg-gray-200 mb-4"></div>
          <h4 className="font-bold">{product.name}</h4>
          <p className="text-gray-600">${product.price}</p>
          <button
            onClick={() => handleAddToCart(product)}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Products;
