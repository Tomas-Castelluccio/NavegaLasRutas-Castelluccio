import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ItemList from "../ItemListContainer/ItemList";
import { getProductsByCategory } from "../../services/productService";

function CategoryContainer() {
  const { marca } = useParams();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProductsByCategory(marca).then((data) => {
      setVehicles(data);
      setLoading(false);
    });
  }, [marca]);

  return <ItemList vehicles={vehicles} loading={loading} text={`Categoría: ${marca}`} />;
}

export default CategoryContainer;
