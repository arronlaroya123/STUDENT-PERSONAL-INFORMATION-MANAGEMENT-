import { Link } from "react-router-dom";

export default function Navbar({ setIsLoggedIn }: any) {
  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
      <div className="container">
        <span className="navbar-brand">Student System</span>

        <div>
          <Link to="/dashboard" className="btn btn-outline-light me-2">Dashboard</Link>
          <Link to="/students" className="btn btn-outline-light me-2">Students</Link>
          <Link to="/grades" className="btn btn-outline-light me-2">Grades</Link>
          <Link to="/admin" className="btn btn-outline-light me-2">Admin</Link>

          <button className="btn btn-danger" onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}