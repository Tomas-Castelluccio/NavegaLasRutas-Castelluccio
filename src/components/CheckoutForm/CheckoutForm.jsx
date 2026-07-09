import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { createOrder } from "../../services/productService";

function CheckoutForm() {
  const { cart, getTotalPrice, clearCart } = useCart();
  const [buyer, setBuyer] = useState({ name: "", email: "", phone: "" });
  const [orderResult, setOrderResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setBuyer((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const items = cart.map(({ id, marca, modelo, precio, quantity }) => ({
        id, marca, modelo, precio, quantity,
      }));
      const total = getTotalPrice();
      const id = await createOrder({ buyer, items, total });
      setOrderResult({ id, buyer, items, total, date: new Date().toLocaleString("es-AR") });
      clearCart();
    } catch {
      alert("Error al generar la orden. Intenta de nuevo.");
    } finally {
      setSubmitting(false);
    }
  }

  if (cart.length === 0 && !orderResult) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <h1 className="text-3xl font-bold">Checkout</h1>
        <p className="text-base-content/60">No hay productos para finalizar.</p>
        <Link to="/" className="btn btn-primary">Ir al catálogo</Link>
      </div>
    );
  }

  if (orderResult) {
    return (
      <div className="max-w-lg mx-auto py-6 text-center">
        <h1 className="text-3xl font-bold text-success mb-2">Compra confirmada</h1>
        <p className="text-base-content/60 mb-6">Tu orden se registró correctamente.</p>

        <div className="card bg-base-100 shadow-sm border border-base-200 p-6 text-left space-y-4">
          <div>
            <p className="text-xs text-base-content/40 uppercase tracking-wide">Orden</p>
            <p className="font-mono font-bold text-sm break-all">{orderResult.id}</p>
            <p className="text-xs text-base-content/40 mt-1">{orderResult.date}</p>
          </div>

          <div className="divider my-1" />

          <div>
            <p className="text-xs text-base-content/40 uppercase tracking-wide">Comprador</p>
            <p className="font-semibold">{orderResult.buyer.name}</p>
            <p className="text-sm text-base-content/60">{orderResult.buyer.email}</p>
            <p className="text-sm text-base-content/60">{orderResult.buyer.phone}</p>
          </div>

          <div className="divider my-1" />

          <div>
            <p className="text-xs text-base-content/40 uppercase tracking-wide mb-2">Productos</p>
            {orderResult.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm py-1">
                <span>{item.marca} {item.modelo} x{item.quantity}</span>
                <span>${(item.precio * item.quantity).toLocaleString("es-AR")}</span>
              </div>
            ))}
          </div>

          <div className="divider my-1" />

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>${orderResult.total.toLocaleString("es-AR")}</span>
          </div>
        </div>

        <Link to="/" className="btn btn-primary mt-6">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto py-6">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="card bg-base-100 shadow-sm border border-base-200 p-6 mb-6">
        <h2 className="font-semibold mb-2">Resumen del pedido</h2>
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between text-sm py-1">
            <span>{item.marca} {item.modelo} x{item.quantity}</span>
            <span>${(item.precio * item.quantity).toLocaleString("es-AR")}</span>
          </div>
        ))}
        <div className="divider my-2" />
        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>${getTotalPrice().toLocaleString("es-AR")}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card bg-base-100 shadow-sm border border-base-200 p-6 space-y-4">
        <h2 className="font-semibold">Datos del comprador</h2>

        <label className="form-control w-full">
          <span className="label-text">Nombre completo</span>
          <input name="name" value={buyer.name} onChange={handleChange} required className="input input-bordered w-full" />
        </label>

        <label className="form-control w-full">
          <span className="label-text">Email</span>
          <input name="email" type="email" value={buyer.email} onChange={handleChange} required className="input input-bordered w-full" />
        </label>

        <label className="form-control w-full">
          <span className="label-text">Teléfono</span>
          <input name="phone" type="tel" value={buyer.phone} onChange={handleChange} required className="input input-bordered w-full" />
        </label>

        <button type="submit" disabled={submitting} className="btn btn-primary w-full">
          {submitting ? <><span className="loading loading-spinner"></span> Generando orden...</> : "Confirmar compra"}
        </button>
      </form>
    </div>
  );
}

export default CheckoutForm;
