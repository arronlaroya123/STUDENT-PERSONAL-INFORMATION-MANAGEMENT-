import { useState } from "react";

export default function Students() {
  const [students, setStudents] = useState<any[]>([]);
  const [name, setName] = useState("");

  const addStudent = () => {
    setStudents([...students, { name }]);
    setName("");
  };

  return (
    <div className="container mt-4">
      <h2>Student Management</h2>

      <input className="form-control mb-2"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)} />

      <button className="btn btn-success mb-3" onClick={addStudent}>
        Add Student
      </button>

      <ul className="list-group">
        {students.map((s, i) => (
          <li key={i} className="list-group-item">{s.name}</li>
        ))}
      </ul>
    </div>
  );
}