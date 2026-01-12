import { Link, useNavigate } from "react-router-dom";

function Home({ isLoggedIn, setIsLoggedIn, user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/"); // go back to home
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">React Store</h1>

        <div>
          {isLoggedIn ? (
            <>
              <Link
                to="/cart"
                className="px-4 py-2 bg-green-500 text-white rounded mr-2"
              >
                Cart
              </Link>

              <Link
                to="/profile"
                className="px-4 py-2 bg-purple-500 text-white rounded mr-2"
              >
                Profile
              </Link>

              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 bg-blue-500 text-white rounded mr-2"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-4 py-2 border border-blue-500 text-blue-500 rounded"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-blue-500 text-white p-20 text-center">
        <h2 className="text-4xl font-bold mb-4">Welcome to React Store!</h2>
        <p className="text-lg">Find the best products for your needs.</p>
      </section>

      {/* Show Products only when logged in */}
      {isLoggedIn && (
        <section className="p-10">
          <h3 className="text-2xl font-bold mb-6">Featured Products</h3>
          {/* You can import <Products /> here if you want */}
        </section>
      )}

      <footer className="bg-white text-center p-4 shadow mt-10">
        &copy; 2026 React Store. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;
