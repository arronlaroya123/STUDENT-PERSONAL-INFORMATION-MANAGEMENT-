export default function Admin() {
  const role = localStorage.getItem("role") || "Admin";

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>

      <div className="card p-3 shadow">
        <h5>Role: {role}</h5>

        <ul>
          <li>Admin → Full access</li>
          <li>Student → View only (future)</li>
          <li>Registrar → Approve grade updates</li>
        </ul>
      </div>
    </div>
  );
}