import { useState, useEffect } from "react";

export default function Grades() {
  const [students, setStudents] = useState<any[]>([]);
  const [selected, setSelected] = useState(0);
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students") || "[]");
    setStudents(data);
  }, []);

  const saveData = (data: any[]) => {
    setStudents(data);
    localStorage.setItem("students", JSON.stringify(data));
  };

  const addGrade = () => {
    const updated = [...students];

    if (!updated[selected].grades) updated[selected].grades = [];

    updated[selected].grades.push({
      subject,
      grade: Number(grade)
    });

    saveData(updated);
    setSubject("");
    setGrade("");
  };

  const computeGPA = (grades: any[]) => {
    if (!grades || grades.length === 0) return "0.00";
    const avg = grades.reduce((sum, g) => sum + g.grade, 0) / grades.length;
    return avg.toFixed(2);
  };

  return (
    <div className="container mt-4">
      <h2>Grades Management</h2>

      <select className="form-select mb-3"
        onChange={(e) => setSelected(Number(e.target.value))}>
        {students.map((s, i) => (
          <option key={i} value={i}>{s.name}</option>
        ))}
      </select>

      <input className="form-control mb-2" placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)} />

      <input className="form-control mb-2" placeholder="Grade"
        value={grade}
        onChange={(e) => setGrade(e.target.value)} />

      <button className="btn btn-primary mb-3" onClick={addGrade}>
        Add Grade
      </button>

      {students[selected]?.grades && (
        <div className="card p-3">
          <h5>Grades</h5>

          <ul>
            {students[selected].grades.map((g: any, i: number) => (
              <li key={i}>{g.subject} - {g.grade}</li>
            ))}
          </ul>

          <h6>GPA: {computeGPA(students[selected].grades)}</h6>
        </div>
      )}
    </div>
  );
}