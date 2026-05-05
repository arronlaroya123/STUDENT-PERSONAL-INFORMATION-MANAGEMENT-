import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setIsLoggedIn }: any) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();
  

  const handleLogin = () => {
  if (user && pass) {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", user);

    // simple role logic
    if (user === "admin") {
      localStorage.setItem("role", "Admin");
    } else {
      localStorage.setItem("role", "Student");
    }

    setIsLoggedIn(true);
    navigate("/dashboard");
  }
};

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
  <div className="card p-4 shadow-lg" style={{ width: "350px" }}>
    <h3 className="text-center mb-3">Student Portal</h3>

    <input
      className="form-control mb-3"
      placeholder="Username"
      onChange={(e) => setUser(e.target.value)}
    />

    <input
      type="password"
      className="form-control mb-3"
      placeholder="Password"
      onChange={(e) => setPass(e.target.value)}
    />

    <button className="btn btn-primary w-100" onClick={handleLogin}>
      Login
    </button>
  </div>
</div>
  );
}
