import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">PSC Quiz</Link>
        <div className="d-flex align-items-center">
          {user ? (
            <>
              <span className="text-light me-3">Welcome, {user.name}</span>
              
              {/* Admin button visible only to admins */}
              {user.isAdmin && (
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => navigate("/admin")}
                >
                  Admin
                </button>
              )}

              <button onClick={handleLogout} className="btn btn-outline-light btn-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-light btn-sm me-2" to="/login">Login</Link>
              <Link className="btn btn-light btn-sm" to="/signup">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
