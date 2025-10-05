import React, { useEffect, useState } from 'react';
import { fetchClasses, createClass, fetchCourses } from '../api';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [courses, setCourses] = useState([]);
  const [name, setName] = useState('');
  const [courseId, setCourseId] = useState('');

  // Demo fallback
  const demoCourses = [
    { id: 1, name: 'Database Systems' },
    { id: 2, name: 'Business Mathematics II' },
    { id: 3, name: 'Computer Networks' },
    { id: 4, name: 'Software Engineering' },
    { id: 5, name: 'Information Security' },
  ];

  const demoClasses = [
    { id: 101, name: 'DBS-2025', course_name: 'Database Systems', total_registered: 35 },
    { id: 102, name: 'BMATH-2025', course_name: 'Business Mathematics II', total_registered: 28 },
    { id: 103, name: 'NET-2025', course_name: 'Computer Networks', total_registered: 40 },
    { id: 104, name: 'SE-2025', course_name: 'Software Engineering', total_registered: 32 },
    { id: 105, name: 'SEC-2025', course_name: 'Information Security', total_registered: 27 },
  ];

  async function load() {
    try {
      const cl = await fetchClasses();
      const co = await fetchCourses();
      setClasses(cl && cl.length ? cl : demoClasses);
      setCourses(co && co.length ? co : demoCourses);
    } catch (err) {
      console.error('Error loading classes/courses:', err);
      setClasses(demoClasses);
      setCourses(demoCourses);
    }
  }

  useEffect(() => { load(); }, []);

  async function addClass(e) {
    e.preventDefault();
    if (!name || !courseId) return alert('⚠️ Fill all fields');
    try {
      await createClass({ name, course_id: courseId });
      setName(''); setCourseId('');
      load();
    } catch (err) {
      console.error('Error creating class:', err);
      alert('❌ Could not create class.');
    }
  }

  function deleteClass(id) {
    if (window.confirm('Are you sure you want to delete this class?')) {
      setClasses(prev => prev.filter(cl => cl.id !== id));
    }
  }

  // Bar Chart Data
  const barData = {
    labels: classes.map(c => c.name),
    datasets: [
      {
        label: 'Registered Students',
        data: classes.map(c => c.total_registered),
        backgroundColor: [
          '#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f'
        ],
      }
    ],
  };

  return (
    <div>
      <h3 className="mb-3 text-primary">📘 Classes</h3>

      {/* Add Class Form */}
      <form onSubmit={addClass} className="mb-4 card p-3 shadow-sm rounded">
        <div className="row g-2">
          <div className="col">
            <input className="form-control" placeholder="Class name" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="col">
            <select className="form-control" value={courseId} onChange={e => setCourseId(e.target.value)}>
              <option value="">-- Select course --</option>
              {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="col-auto">
            <button className="btn btn-primary" type="submit">➕ Add Class</button>
          </div>
        </div>
      </form>

      {/* Classes Table */}
      <div className="card shadow-sm rounded p-3 mb-4">
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Course</th>
                <th>Registered Students</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {classes.length > 0 ? classes.map((cl, idx) => (
                <tr key={cl.id}>
                  <td>{idx+1}</td>
                  <td>{cl.name}</td>
                  <td>{cl.course_name}</td>
                  <td>{cl.total_registered}</td>
                  <td>
                    <button className="btn btn-sm btn-danger" onClick={() => deleteClass(cl.id)}>🗑️ Delete</button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="5" className="text-center text-muted">No classes found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="card shadow-sm rounded p-3">
        <h5 className="mb-3 text-success">📊 Class Registration Analysis</h5>
        <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
      </div>
    </div>
  );
}
