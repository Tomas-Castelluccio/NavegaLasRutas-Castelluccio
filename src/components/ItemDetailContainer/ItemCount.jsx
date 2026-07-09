import { useState } from "react";

function ItemCount({ stock, initial, onAdd }) {
  const [count, setCount] = useState(initial);
  const min = 1;

  function increment() {
    if (count < stock) setCount(count + 1);
  }

  function decrement() {
    if (count > min) setCount(count - 1);
  }

  const isMin = count <= min;
  const isMax = count >= stock;
  const isOutOfStock = stock <= 0;

  return (
    <div className="flex flex-col gap-3 w-full max-w-xs">
      <div className="join w-full">
        <button onClick={decrement} disabled={isMin} className="join-item btn btn-outline w-1/4 text-3xl disabled:opacity-30">
          -
        </button>
        <div className="join-item btn btn-outline no-animation pointer-events-none w-2/4 text-lg">
          {count}
        </div>
        <button onClick={increment} disabled={isMax} className="join-item btn btn-outline w-1/4 text-3xl disabled:opacity-30">
          +
        </button>
      </div>
      <p className="text-sm text-base-content/60 text-center">
        {isOutOfStock ? "Sin stock" : `${stock} unidad(es) disponible(s)`}
      </p>
      <button onClick={() => onAdd(count)} disabled={isOutOfStock} className="btn btn-primary w-full disabled:opacity-50">
        Agregar al carrito
      </button>
    </div>
  );
}

export default ItemCount;
