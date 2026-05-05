import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ isLoggedIn, setIsLoggedIn }: any) {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container">
        <span className="navbar-brand fw-bold">🎓 School Portal</span>

        <div className="d-flex align-items-center gap-2">
          {isLoggedIn ? (
            <>
              <span className="text-white me-3">
                Welcome, <b>{username}</b>
              </span>

              <Link to="/dashboard" className="btn btn-light btn-sm">
                Dashboard
              </Link>
              <Link to="/students" className="btn btn-light btn-sm">
                Students
              </Link>
              <Link to="/grades" className="btn btn-light btn-sm">
                Grades
              </Link>

              <button className="btn btn-danger btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/" className="btn btn-warning btn-sm">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}