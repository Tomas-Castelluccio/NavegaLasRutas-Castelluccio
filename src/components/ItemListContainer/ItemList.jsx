import Item from "./Item";

function ItemList({ vehicles, text }) {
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
