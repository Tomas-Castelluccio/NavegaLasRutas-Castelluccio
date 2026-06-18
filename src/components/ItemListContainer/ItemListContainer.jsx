import { useState, useEffect } from "react";
import ItemList from "./ItemList";
import { getProducts } from "../../services/productService";

function ItemListContainer({ text }) {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then((data) => {
      setVehicles(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="text-center m-10">Cargando vehículos...</p>;

  return <ItemList vehicles={vehicles} text={text} />;
}

export default ItemListContainer;
