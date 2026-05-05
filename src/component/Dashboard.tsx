export default function Dashboard() {
  return (
    <div className="container mt-4">
      <h2>Dashboard</h2>

      <div className="row">
        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h5>Total Students</h5>
            <p>120</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h5>Subjects</h5>
            <p>25</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h5>Pending Requests</h5>
            <p>5</p>
          </div>
        </div>
      </div>
    </div>
  );
}