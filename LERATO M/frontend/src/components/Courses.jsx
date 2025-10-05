import React, { useEffect, useState } from 'react';
import { fetchCourses, createCourse, assignCourse } from '../api';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [faculty, setFaculty] = useState('Faculty of ICT');
  const [users, setUsers] = useState([]);

  const demoCourses = [
    { id: 1, name: 'Database Systems', code: 'DBS101', faculty: 'ICT', lecturer_name: 'Mokete Lekhooa' },
    { id: 2, name: 'Business Mathematics II', code: 'BMATH201', faculty: 'ICT', lecturer_name: 'Ntseng Mokoena' },
    { id: 3, name: 'Computer Networks', code: 'NET301', faculty: 'ICT', lecturer_name: null },
    { id: 4, name: 'Software Engineering', code: 'SE401', faculty: 'ICT', lecturer_name: 'Palesa Thabo' },
    { id: 5, name: 'Information Security', code: 'SEC305', faculty: 'ICT', lecturer_name: 'Thato Mohlanka' },
  ];

  const demoUsers = [
    { id: 11, name: 'Mokete Lekhooa' },
    { id: 12, name: 'Ntseng Mokoena' },
    { id: 13, name: 'Palesa Thabo' },
    { id: 14, name: 'Thato Mohlanka' },
  ];

  async function load() {
    try {
      const c = await fetchCourses();
      setCourses(c && c.length ? c : demoCourses);
      setUsers(demoUsers);
    } catch (err) {
      console.error('Error loading courses/users:', err);
      setCourses(demoCourses);
      setUsers(demoUsers);
    }
  }

  useEffect(() => { load(); }, []);

  async function addCourse(e) {
    e.preventDefault();
    if (!name || !code) return alert('⚠️ Fill in all fields');
    try {
      await createCourse({ name, code, faculty });
      setName(''); setCode('');
      load();
    } catch (err) {
      console.error('Error creating course:', err);
      alert('❌ Could not create course.');
    }
  }

  async function onAssign(courseId, userId) {
    if (!userId) return;
    try {
      await assignCourse(courseId, userId);
      load();
    } catch (err) {
      console.error('Error assigning course:', err);
      alert('Assignment failed.');
    }
  }

  // Pie Chart Data - courses per lecturer
  const lecturerCounts = {};
  courses.forEach(c => {
    const lecturer = c.lecturer_name || 'Unassigned';
    lecturerCounts[lecturer] = (lecturerCounts[lecturer] || 0) + 1;
  });

  const pieData = {
    labels: Object.keys(lecturerCounts),
    datasets: [
      {
        data: Object.values(lecturerCounts),
        backgroundColor: ['#ff6384', '#36a2eb', '#ffcd56', '#4bc0c0', '#9966ff', '#c9cbcf'],
      }
    ]
  };

  return (
    <div>
      <h3 className="mb-3 text-success">📚 Courses</h3>

      {/* Add Course Form */}
      <form onSubmit={addCourse} className="mb-4 card p-3 shadow-sm rounded">
        <div className="row g-2">
          <div className="col">
            <input className="form-control" placeholder="Course name" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="col">
            <input className="form-control" placeholder="Code" value={code} onChange={e => setCode(e.target.value)} />
          </div>
          <div className="col">
            <input className="form-control" placeholder="Faculty" value={faculty} onChange={e => setFaculty(e.target.value)} />
          </div>
          <div className="col-auto">
            <button className="btn btn-primary" type="submit">➕ Add</button>
          </div>
        </div>
      </form>

      {/* Courses Table */}
      <div className="card shadow-sm rounded p-3 mb-4">
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Code</th>
                <th>Faculty</th>
                <th>Assigned To</th>
                <th>Assign</th>
              </tr>
            </thead>
            <tbody>
              {courses.length > 0 ? courses.map(c => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.code}</td>
                  <td>{c.faculty}</td>
                  <td>{c.lecturer_name || '-'}</td>
                  <td>
                    <select className="form-select form-select-sm" onChange={e => onAssign(c.id, e.target.value)} defaultValue="">
                      <option value="">Assign</option>
                      {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                    </select>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="5" className="text-center text-muted">No courses found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="card shadow-sm rounded p-3">
        <h5 className="mb-3 text-warning">📊 Courses Distribution by Lecturer</h5>
        <Pie data={pieData} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
      </div>
    </div>
  );
}
