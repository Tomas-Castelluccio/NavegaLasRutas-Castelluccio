import { Link } from "react-router-dom";

function Item({ vehicle }) {
  const { id, marca, modelo, precio, img } = vehicle;
  return (
    <div className="card bg-base-100 shadow-sm">
      <figure>
        <img src={img || "/img/250px-Honda_NSX_3.0_Type_S_(NA1)_front.jpg"} alt={marca} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {marca} {modelo}
        </h2>
        <p>${precio?.toLocaleString("es-AR")}</p>
        <div className="card-actions justify-end">
          <Link to={`/item/${id}`} className="btn btn-primary">
            Ver detalle
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Item;
