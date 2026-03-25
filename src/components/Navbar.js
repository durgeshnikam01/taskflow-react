import React from "react";

function Navbar({ isLoggedIn, setIsLoggedIn }) {

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  return (
    <nav className="navbar navbar-expand-lg bg-primary shadow-sm">
      <div className="container">

        <span className="navbar-brand fw-bold text-white">
          ❄️TaskFlow
        </span>

        {isLoggedIn && (
          <button
            className="btn btn-light btn-sm"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}

export default Navbar;