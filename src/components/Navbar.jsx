import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-gray-800 text-white p-4 flex gap-6">
      <Link to="/">Home</Link>

      <Link to="/products">Products</Link>

      <Link to="/cart">Cart</Link>
    </div>
  );
}

export default Navbar;