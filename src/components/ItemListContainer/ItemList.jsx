import Item from "./Item";
import Spinner from "../Spinner/Spinner";

function ItemList({ vehicles, loading, text }) {
  if (loading) return <Spinner text="Cargando vehículos..." />;

  if (!vehicles.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <h2 className="text-3xl font-bold">{text}</h2>
        <p className="text-base-content/60">No se encontraron vehículos en esta categoría.</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto pr-2">
      <h2 className="text-3xl font-bold my-3">{text}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pb-6">
        {vehicles.map((vehicle) => (
          <Item key={vehicle.id} vehicle={vehicle} />
        ))}
      </div>
    </div>
  );
}

export default ItemList;
