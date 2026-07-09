import { useState } from "react";
import { Link } from "react-router-dom";
import ItemCount from "./ItemCount";
import Spinner from "../Spinner/Spinner";
import { useCart } from "../../context/CartContext";

function ItemDetail({ product, loading }) {
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  if (loading) return <Spinner text="Cargando detalle..." />;
  if (!product) return <p className="text-center m-10">Producto no encontrado</p>;
  const { marca, modelo, anio, motor, aspiracion, cilindrada, potencia, traccion, peso, millaje, precio, img, stock } = product;

  function handleAdd(quantity) {
    addItem(product, quantity);
    setAdded(true);
  }

  return (
    <div className="flex justify-center items-center py-10">
      <div className="card lg:card-side w-full max-w-3xl bg-base-100 shadow-sm border border-base-200">
        <figure className="lg:w-96">
          <img className="h-full w-full object-cover" src={img} alt={`${marca} ${modelo}`} />
        </figure>

        <div className="card-body">
          <h2 className="card-title text-2xl">
            {marca} {modelo}
          </h2>

          <div className="text-base-content/70 space-y-1">
            <p>Año: {anio}</p>
            <p>Motor: {motor} ({cilindrada})</p>
            <p>Aspiración: {aspiracion}</p>
            <p>Potencia: {potencia}</p>
            <p>Tracción: {traccion}</p>
            <p>Peso: {peso}</p>
            <p>Millaje: {millaje}</p>
          </div>

          <p className="text-3xl font-bold">${precio?.toLocaleString("es-AR")}</p>

          <div className="card-actions justify-end mt-4">
            {added ? (
              <div className="flex flex-col items-center gap-3 w-full">
                <p className="text-success font-semibold">
                  Agregaste {marca} {modelo} al carrito
                </p>
                <div className="flex gap-2 w-full">
                  <Link to="/cart" className="btn btn-primary flex-1">Ver carrito</Link>
                  <Link to="/" className="btn btn-outline btn-primary flex-1">Seguir comprando</Link>
                </div>
              </div>
            ) : (
              <ItemCount stock={stock} initial={1} onAdd={handleAdd} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;
