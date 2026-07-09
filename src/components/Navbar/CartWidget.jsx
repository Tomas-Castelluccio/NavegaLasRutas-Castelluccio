import { Cart } from "@boxicons/react";
import { useCart } from "../../context/CartContext";

function CartWidget() {
  const { getTotalUnits } = useCart();
  const units = getTotalUnits();

  return (
    <div className="btn btn-ghost btn-circle">
      <div className="indicator">
        <Cart size="md" />
        {units > 0 && (
          <span className="badge badge-sm indicator-item">{units}</span>
        )}
      </div>
    </div>
  );
}

export default CartWidget;
