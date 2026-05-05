import { useState, useEffect } from "react";

export default function Students() {
  const [students, setStudents] = useState<any[]>([]);

  const [form, setForm] = useState<any>({
    name: "",
    dob: "",
    gender: "",
    contact: "",
    address: ""
  });

  const [editIndex, setEditIndex] = useState<number | null>(null);

  // ⭐ NEW: modal state
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  // Load data
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students") || "[]");
    setStudents(data);
  }, []);

  // Save data
  const saveData = (data: any) => {
    setStudents(data);
    localStorage.setItem("students", JSON.stringify(data));
  };

  // CREATE / UPDATE
  const handleSubmit = () => {
    if (!form.name) return alert("Name required");

    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = form;
      saveData(updated);
      setEditIndex(null);
    } else {
      saveData([...students, form]);
    }

    setForm({ name: "", dob: "", gender: "", contact: "", address: "" });
  };

  // DELETE
  const handleDelete = (index: number) => {
    const updated = students.filter((_, i) => i !== index);
    saveData(updated);
  };

  // EDIT
  const handleEdit = (index: number) => {
    setForm(students[index]);
    setEditIndex(index);
  };

  return (
    <div className="container mt-4">
      <h2>Student Management</h2>

     
      {/* FORM */}
<div className="card p-3 mb-3 shadow">

  <input
    className="form-control mb-2"
    placeholder="Full Name"
    value={form.name}
    onChange={(e) => setForm({ ...form, name: e.target.value })}
  />

  <input
    className="form-control mb-2"
    type="date"
    value={form.dob}
    onChange={(e) => setForm({ ...form, dob: e.target.value })}
  />

  <input
    className="form-control mb-2"
    placeholder="Gender"
    value={form.gender}
    onChange={(e) => setForm({ ...form, gender: e.target.value })}
  />

  {/* NEW FIELDS ADDED */}

  <input
    className="form-control mb-2"
    placeholder="Nationality"
    value={form.nationality}
    onChange={(e) => setForm({ ...form, nationality: e.target.value })}
  />

  <input
    className="form-control mb-2"
    placeholder="Civil Status"
    value={form.civilStatus}
    onChange={(e) => setForm({ ...form, civilStatus: e.target.value })}
  />

  <input
    className="form-control mb-2"
    placeholder="Contact"
    value={form.contact}
    onChange={(e) => setForm({ ...form, contact: e.target.value })}
  />

  <input
    className="form-control mb-2"
    placeholder="Email"
    value={form.email}
    onChange={(e) => setForm({ ...form, email: e.target.value })}
  />

  <input
    className="form-control mb-2"
    placeholder="Address"
    value={form.address}
    onChange={(e) => setForm({ ...form, address: e.target.value })}
  />

  <input
    className="form-control mb-2"
    placeholder="Status"
    value={form.status}
    onChange={(e) => setForm({ ...form, status: e.target.value })}
  />
  <button type="button" onClick={handleSubmit} className="btn btn-primary">
  Submit Form
</button>

</div>
      {/* TABLE */}
      <table className="table table-bordered shadow">
  <thead className="table-dark">
    <tr>
      <th>Name</th>
      <th>DOB</th>
      <th>Gender</th>
      <th>Actions</th>
    </tr>
  </thead>

  <tbody>
    {students.map((s, i) => (
      <tr key={i}>
        <td>{s.name}</td>
        <td>{s.dob}</td>
        <td>{s.gender}</td>

        <td>
          <button
            className="btn btn-warning btn-sm me-2"
            onClick={() => handleEdit(i)}
          >
            Edit
          </button>

          <button
            className="btn btn-danger btn-sm me-2"
            onClick={() => handleDelete(i)}
          >
            Delete
          </button>

          {/* 3 DOT BUTTON */}
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setSelectedStudent(s)}
          >
            ⋮
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

      {/* ⭐ MODAL POPUP */}
      {selectedStudent && (
        <div className="modal-overlay">
          <div className="modal-box">

            <div className="modal-header">
              <h5>Student Information</h5>
              <button
                className="btn-close"
                onClick={() => setSelectedStudent(null)}
              ></button>
            </div>

            <div className="modal-body">
            <p><b>Name:</b> {selectedStudent.name}</p>
            <p><b>Date of Birth:</b> {selectedStudent.dob}</p>
           <p><b>Gender:</b> {selectedStudent.gender}</p>
              <p><b>Nationality:</b> {selectedStudent.nationality}</p>
            <p><b>Civil Status:</b> {selectedStudent.civilStatus}</p>
  <p><b>Contact:</b> {selectedStudent.contact}</p>
  <p><b>Email:</b> {selectedStudent.email}</p>
  <p><b>Address:</b> {selectedStudent.address}</p>
  <p><b>Status:</b> {selectedStudent.status}</p>
</div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setSelectedStudent(null)}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}