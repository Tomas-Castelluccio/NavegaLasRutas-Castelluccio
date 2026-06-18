import ItemCount from "./ItemCount";

function ItemDetail({ product }) {
  const { marca, modelo, anio, motor, aspiracion, cilindrada, potencia, traccion, peso, millaje, precio, img } = product;

  function handleAdd(quantity) {
    alert(`Agregaste ${quantity} unidad(es) de ${marca} ${modelo} al carrito`);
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
            <ItemCount stock={10} initial={1} onAdd={handleAdd} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;
