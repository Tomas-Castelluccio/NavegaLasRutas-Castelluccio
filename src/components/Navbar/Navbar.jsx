import { Link, NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";
import logo from "../../assets/logo.svg";

const categories = ["Mazda", "Porsche", "Honda", "Ferrari", "Toyota", "BMW"];

function Navbar() {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl">
          <img src={logo} alt="AutoPlus" className="h-10 w-auto" />
          AutoPlus
        </Link>
      </div>

      <div className="flex-none gap-2">
        <NavLink to="/" end className="btn btn-ghost btn-sm">
          Catálogo
        </NavLink>

        <div className="dropdown dropdown-hover dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-sm">
            Categorías
          </div>
          <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-40 p-2 shadow-sm">
            {categories.map((cat) => (
              <li key={cat}>
                <NavLink to={`/category/${cat.toLowerCase()}`}>{cat}</NavLink>
              </li>
            ))}
          </ul>
        </div>

        <Link to="/cart" className="mr-2">
          <CartWidget />
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
