import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <h3 className="text-white">Shoe Hub</h3>

      <div>
        <Link to="/" className="btn btn-outline-light mx-2">Home</Link>
        <Link to="/login" className="btn btn-outline-light mx-2">Login</Link>
        <Link to="/register" className="btn btn-outline-light mx-2">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;