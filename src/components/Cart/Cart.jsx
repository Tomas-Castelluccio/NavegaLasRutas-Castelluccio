import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";

function Cart() {
  const { cart, removeItem, clearCart, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <h1 className="text-3xl font-bold">Carrito de compras</h1>
        <p className="text-base-content/60">No hay productos en el carrito.</p>
        <Link to="/" className="btn btn-primary">Ir al catálogo</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-6">
      <h1 className="text-3xl font-bold mb-6">Carrito de compras</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} onRemove={removeItem} />
        ))}
      </div>

      <div className="divider" />

      <div className="flex justify-between items-center">
        <div>
          <button onClick={clearCart} className="btn btn-outline btn-sm">Vaciar carrito</button>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold">Total: ${getTotalPrice().toLocaleString("es-AR")}</p>
          <Link to="/checkout" className="btn btn-primary mt-2">Finalizar compra</Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
