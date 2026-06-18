import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <h1 className="text-6xl font-bold text-base-content/30">404</h1>
      <p className="text-xl mt-4">Página no encontrada</p>
      <p className="text-base-content/60 mt-2">La ruta a la que intentaste acceder no existe.</p>
      <Link to="/" className="btn btn-primary mt-6">
        Volver al inicio
      </Link>
    </div>
  );
}

export default NotFound;
