import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-green-700 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <Link to="/" className="text-3xl font-bold flex items-center gap-2">
          🌾 <span>FarmSarthi</span>
        </Link>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-6 text-lg">

          <Link
            to="/"
            className="hover:text-yellow-300 transition"
          >
            Home
          </Link>

          <Link
            to="/crops"
            className="hover:text-yellow-300 transition"
          >
            Crops
          </Link>

          <Link
            to="/add-crop"
            className="hover:text-yellow-300 transition"
          >
            Add Crop
          </Link>

          <Link
            to="/dashboard"
            className="hover:text-yellow-300 transition"
          >
            Dashboard
          </Link>

          <Link
            to="/login"
            className="hover:text-yellow-300 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-white text-green-700 px-5 py-2 rounded-xl font-semibold hover:bg-yellow-300 transition"
          >
            Register
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;