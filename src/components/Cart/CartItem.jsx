function CartItem({ item, onRemove }) {
  return (
    <div className="card card-side bg-base-100 shadow-sm items-center p-4">
      <figure className="w-24 h-24">
        <img src={item.img} alt={`${item.marca} ${item.modelo}`} className="object-cover w-full h-full rounded-box" />
      </figure>
      <div className="card-body flex-row items-center justify-between gap-4">
        <div>
          <h2 className="card-title text-base">{item.marca} {item.modelo}</h2>
          <p className="text-sm text-base-content/60">${item.precio?.toLocaleString("es-AR")} c/u</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="font-semibold">Cant: {item.quantity}</p>
            <p className="text-sm text-base-content/70">
              Subtotal: ${(item.precio * item.quantity).toLocaleString("es-AR")}
            </p>
          </div>
          <button onClick={() => onRemove(item.id)} className="btn btn-ghost btn-square btn-sm text-error">
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
