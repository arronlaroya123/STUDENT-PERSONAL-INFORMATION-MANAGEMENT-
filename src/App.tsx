import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Students from "./components/Students";
import Grades from "./components/Grades";
import Admin from "./components/Admin";
import { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      {isLoggedIn && <Navbar setIsLoggedIn={setIsLoggedIn} />}

      <Routes>
        <Route path="/" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/dashboard" element={isLoggedIn ? <Dashboard /> : <Navigate to="/" />} />
        <Route path="/students" element={isLoggedIn ? <Students /> : <Navigate to="/" />} />
        <Route path="/grades" element={isLoggedIn ? <Grades /> : <Navigate to="/" />} />
        <Route path="/admin" element={isLoggedIn ? <Admin /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;