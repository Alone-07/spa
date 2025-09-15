import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, logOut, setAuthToken } from "./service";
import { useAuth } from "./AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [role, setRole] = useState<string | null>(null);
  const {isLogged} = useAuth();

  useEffect(() => {
    const checkAuth = () => {
        setRole(localStorage.getItem("role"));
        isLoggedIn().then((res) => {
            setIsLogged(res);
        });
    };
    
    checkAuth();
      // Listen for changes from other tabs/components
    window.addEventListener("storage", checkAuth);

    return () => {
        window.removeEventListener("storage", checkAuth);
    };

  }, []);

  const logout = async () => {
    const res = await logOut();
    if(res.status === 200) {
      setAuthToken('');
      navigate('/login');
    }
  };
  return (
    <nav className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold">
              SPA & Salon
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-gray-300">
              Home
            </Link>
            <Link to="/services" className="hover:text-gray-300">
              Services
            </Link>
            <Link to="/about" className="hover:text-gray-300">
              About
            </Link>
            <Link to="/contact" className="hover:text-gray-300">
              Contact
            </Link>

            {/* Show Appointments tab for everyone */}
            <Link to="/appointments" className="hover:text-gray-300">
              Appointments
            </Link>
          </div>

          {/* Auth Buttons */}
          {!isLogged &&
            <div className="hidden md:flex space-x-4">
                <Link
                to="/login"
                className="px-4 py-2 rounded bg-white text-black hover:bg-gray-200"
                >
                Login
                </Link>
                <Link
                to="/register"
                className="px-4 py-2 rounded bg-gray-800 text-white hover:bg-gray-700"
                >
                Sign Up
                </Link>
            </div>
          }
          {isLogged &&
            <div className="hidden md:flex space-x-4">
                <button 
                className="px-4 py-2 rounded bg-white text-black hover:bg-gray-200"
                onClick={logout}
                >
                Logout
                </button>
            </div>
          }

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-black">
          <Link to="/" className="block hover:text-gray-300">
            Home
          </Link>
          <Link to="/services" className="block hover:text-gray-300">
            Services
          </Link>
          <Link to="/about" className="block hover:text-gray-300">
            About
          </Link>
          <Link to="/contact" className="block hover:text-gray-300">
            Contact
          </Link>
          <Link to="/appointments" className="block hover:text-gray-300">
            Appointments
          </Link>

          <div className="flex flex-col space-y-2 mt-2">
            <Link
              to="/login"
              className="px-4 py-2 rounded bg-white text-black hover:bg-gray-200"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 rounded bg-gray-800 text-white hover:bg-gray-700"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
