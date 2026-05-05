import { useEffect, useState } from "react";

export default function Dashboard() {
  const [students, setStudents] = useState<any[]>([]);
  const username = localStorage.getItem("username");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students") || "[]");
    setStudents(data);
  }, []);

  // ✅ total students
  const totalStudents = students.length;

  // ✅ total subjects
  const totalSubjects = students.reduce((count, s) => {
    return count + (s.grades ? s.grades.length : 0);
  }, 0);

  // ✅ compute overall GPA
  const computeOverallGPA = () => {
    let allGrades: number[] = [];

    students.forEach((s) => {
      if (s.grades) {
        s.grades.forEach((g: any) => {
          allGrades.push(g.grade);
        });
      }
    });

    if (allGrades.length === 0) return "0.00";

    const avg =
      allGrades.reduce((sum, g) => sum + g, 0) / allGrades.length;

    return avg.toFixed(2);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Dashboard</h2>

      <div className="alert alert-primary shadow">
        Welcome back, <b>{username}</b> 👋
      </div>

      {/* STATS CARDS */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card text-center shadow p-3">
            <h5>Total Students</h5>
            <h2 className="text-primary">{totalStudents}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center shadow p-3">
            <h5>Total Grades Encoded</h5>
            <h2 className="text-success">{totalSubjects}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center shadow p-3">
            <h5>Overall GPA</h5>
            <h2 className="text-danger">{computeOverallGPA()}</h2>
          </div>
        </div>
      </div>

      {/* RECENT STUDENTS */}
      <div className="card shadow p-3">
        <h5>Recent Students</h5>

        {students.length === 0 ? (
          <p>No students added yet.</p>
        ) : (
          <ul className="list-group">
            {students.slice(-5).map((s, i) => (
              <li key={i} className="list-group-item">
                {s.name} - {s.address}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}