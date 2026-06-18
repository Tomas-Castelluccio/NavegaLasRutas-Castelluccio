import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "./ItemDetail";
import { getProductById } from "../../services/productService";

function ItemDetailContainer() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    let cancelled = false;
    getProductById(id).then((found) => {
      if (!cancelled) {
        setProduct(found);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [id]);

  if (loading) return <p className="text-center m-10">Cargando detalle...</p>;

  if (!product) return <p className="text-center m-10">Producto no encontrado</p>;

  return <ItemDetail product={product} />;
}

export default ItemDetailContainer;
