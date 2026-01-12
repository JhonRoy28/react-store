import { useNavigate } from "react-router-dom";

function Navbar({ isLoggedIn, setIsLoggedIn, user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate("/products")}
      >
        React Store
      </h1>

      {isLoggedIn && (
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-700">
            👤 {user}
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-3 py-1 rounded text-sm"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
