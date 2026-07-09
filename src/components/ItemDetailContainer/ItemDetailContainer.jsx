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

  return <ItemDetail product={product} loading={loading} />;
}

export default ItemDetailContainer;
