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

  return <ItemList vehicles={vehicles} loading={loading} text={text} />;
}

export default ItemListContainer;
