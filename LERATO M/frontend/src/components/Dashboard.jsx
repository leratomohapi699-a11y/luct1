import React, { useEffect, useState } from "react";
import { fetchReports, fetchTotals, fetchClasses, fetchCourses, exportReportsUrl } from "../api";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export default function Dashboard() {
  const [reports, setReports] = useState([]);
  const [totals, setTotals] = useState([]);
  const [classes, setClasses] = useState([]);
  const [courses, setCourses] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Demo fallback data
  const demoReports = [
    { id: 1, course_name: "Database Systems", course_code: "DBS101", lecturer_name: "Ntseng Mokoena", actual_present: 25, created_at: new Date().toISOString() },
    { id: 2, course_name: "Business Mathematics II", course_code: "BMATH201", lecturer_name: "Palesa Mokoena", actual_present: 28, created_at: new Date().toISOString() },
    { id: 3, course_name: "Computer Networks", course_code: "NET301", lecturer_name: "Lebohang Thato", actual_present: 30, created_at: new Date().toISOString() },
    { id: 4, course_name: "Software Engineering", course_code: "SE401", lecturer_name: "Ntate Palesa", actual_present: 22, created_at: new Date().toISOString() },
    { id: 5, course_name: "Information Security", course_code: "SEC305", lecturer_name: "Mohlanka Thato", actual_present: 20, created_at: new Date().toISOString() },
  ];

  const demoClasses = [
    { id: 101, name: "DBS-2025", total_registered: 35 },
    { id: 102, name: "BMATH-2025", total_registered: 28 },
    { id: 103, name: "NET-2025", total_registered: 40 },
  ];

  const demoCourses = [
    { id: 1, name: "Database Systems" },
    { id: 2, name: "Business Mathematics II" },
    { id: 3, name: "Computer Networks" },
  ];

  const demoTotals = [
    { faculty_name: "Faculty of ICT", total_registered: 103 },
    { faculty_name: "Faculty of Business", total_registered: 80 },
    { faculty_name: "Faculty of Arts", total_registered: 60 },
  ];

  async function loadReports(q) {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchReports(q);
      setReports(data && data.length ? data : demoReports);
    } catch (err) {
      setReports(demoReports);
      setError("Failed to load reports. Showing demo data.");
    } finally {
      setLoading(false);
    }
  }

  async function loadTotals() {
    try {
      const t = await fetchTotals();
      setTotals(t && t.length ? t : demoTotals);
    } catch {
      setTotals(demoTotals);
    }
  }

  async function loadClassesAndCourses() {
    try {
      const cl = await fetchClasses();
      const co = await fetchCourses();
      setClasses(cl && cl.length ? cl : demoClasses);
      setCourses(co && co.length ? co : demoCourses);
    } catch {
      setClasses(demoClasses);
      setCourses(demoCourses);
    }
  }

  useEffect(() => {
    loadReports();
    loadTotals();
    loadClassesAndCourses();
  }, []);

  async function onSearch(e) {
    e.preventDefault();
    await loadReports(query);
  }

  // Charts
  const barData = {
    labels: reports.map((r) => r.course_code),
    datasets: [
      {
        label: "Students Present",
        data: reports.map((r) => r.actual_present),
        backgroundColor: [
          "#4e79a7", "#f28e2b", "#e15759", "#76b7b2", "#59a14f"
        ],
      },
    ],
  };

  const pieData = {
    labels: totals.map((t) => t.faculty_name),
    datasets: [
      {
        data: totals.map((t) => t.total_registered),
        backgroundColor: [
          "#a0cbe8", "#ffbe7d", "#ff9d9a", "#8cd17d", "#b6992d"
        ],
      },
    ],
  };

  return (
    <div className="container py-3">

      {/* Search + Export */}
      <div className="mb-4 card p-3 shadow-sm rounded">
        <form onSubmit={onSearch} className="d-flex align-items-center">
          <input
            className="form-control me-2"
            placeholder="🔍 Search by faculty, class, course, lecturer or topic"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="btn btn-primary me-2" type="submit">Search</button>
          <button
            type="button"
            className="btn btn-success"
            onClick={() => window.open(exportReportsUrl(), "_blank")}
          >
            Download Excel
          </button>
        </form>
      </div>

      {/* Summary Cards */}
      <div className="row mb-4 text-center">
        <div className="col-md-3 mb-3">
          <div className="card text-white bg-primary shadow-sm rounded p-3">
            <h5>📄 Total Reports</h5>
            <h2>{reports.length}</h2>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card text-white bg-success shadow-sm rounded p-3">
            <h5>📚 Total Courses</h5>
            <h2>{courses.length}</h2>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card text-white bg-warning shadow-sm rounded p-3">
            <h5>👨‍🎓 Total Classes</h5>
            <h2>{classes.length}</h2>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card text-white bg-danger shadow-sm rounded p-3">
            <h5>🏛️ Total Faculties</h5>
            <h2>{totals.length}</h2>
          </div>
        </div>
      </div>

      {/* Recent Reports Table */}
      <div className="card mb-4 shadow-sm rounded">
        <div className="card-header fw-bold text-primary">📝 Recent Reports</div>
        <div className="card-body table-responsive" style={{ maxHeight: 300 }}>
          {loading ? (
            <div className="text-center">⏳ Loading...</div>
          ) : reports.length > 0 ? (
            <table className="table table-striped table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>📚 Course (Code)</th>
                  <th>👨‍🏫 Lecturer</th>
                  <th>✅ Present</th>
                  <th>🗓️ Created At</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r) => (
                  <tr key={r.id}>
                    <td>{r.course_name} ({r.course_code})</td>
                    <td>{r.lecturer_name || "N/A"}</td>
                    <td>{r.actual_present}</td>
                    <td>{new Date(r.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center text-muted py-3">No recent reports available 📄</div>
          )}
        </div>
      </div>

      {/* Charts */}
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm rounded">
            <div className="card-header fw-bold text-primary">📊 Attendance by Course</div>
            <div className="card-body">
              <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm rounded">
            <div className="card-header fw-bold text-success">🏛️ Total Registered by Faculty</div>
            <div className="card-body">
              <Pie data={pieData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
