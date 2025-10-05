import React, { useState } from 'react';
import { createReport } from '../api';

const empty = {
  faculty_name: 'Faculty of ICT',
  class_name: '',
  week_of_reporting: '',
  date_of_lecture: '',
  course_name: '',
  course_code: '',
  lecturer_name: '',
  actual_present: 0,
  total_registered: 0,
  venue: '',
  scheduled_time: '',
  topic: '',
  learning_outcomes: '',
  recommendations: ''
};

export default function ReportForm() {
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState('');

  function onChange(e){
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function onSubmit(e){
    e.preventDefault();
    try {
      const res = await createReport({ 
        ...form, 
        actual_present: Number(form.actual_present), 
        total_registered: Number(form.total_registered)
      });
      setMsg('✅ Report saved. ID: ' + res.id);
      setForm(empty);
    } catch(err) {
      setMsg('❌ Error saving: ' + (err.message || ''));
    }
  }

  return (
    <div className="card p-4 shadow-sm rounded mb-4">
      <h4 className="mb-3 text-primary">📝 Submit Lecture Report</h4>
      {msg && <div className="alert alert-info">{msg}</div>}

      <form onSubmit={onSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Faculty Name</label>
            <input name="faculty_name" className="form-control" value={form.faculty_name} onChange={onChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Class Name</label>
            <input name="class_name" className="form-control" value={form.class_name} onChange={onChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Week of Reporting</label>
            <input name="week_of_reporting" className="form-control" value={form.week_of_reporting} onChange={onChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Date of Lecture</label>
            <input type="date" name="date_of_lecture" className="form-control" value={form.date_of_lecture} onChange={onChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Course Name</label>
            <input name="course_name" className="form-control" value={form.course_name} onChange={onChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Course Code</label>
            <input name="course_code" className="form-control" value={form.course_code} onChange={onChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Lecturer's Name</label>
            <input name="lecturer_name" className="form-control" value={form.lecturer_name} onChange={onChange} />
          </div>
          <div className="col-md-3">
            <label className="form-label">Actual Number Present</label>
            <input type="number" name="actual_present" className="form-control" value={form.actual_present} onChange={onChange} />
          </div>
          <div className="col-md-3">
            <label className="form-label">Total Registered</label>
            <input type="number" name="total_registered" className="form-control" value={form.total_registered} onChange={onChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Venue</label>
            <input name="venue" className="form-control" value={form.venue} onChange={onChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Scheduled Time</label>
            <input name="scheduled_time" className="form-control" value={form.scheduled_time} onChange={onChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Topic Taught</label>
            <input name="topic" className="form-control" value={form.topic} onChange={onChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Learning Outcomes</label>
            <textarea name="learning_outcomes" className="form-control" value={form.learning_outcomes} onChange={onChange} />
          </div>
          <div className="col-12">
            <label className="form-label">Recommendations</label>
            <textarea name="recommendations" className="form-control" value={form.recommendations} onChange={onChange} />
          </div>
        </div>

        <button className="btn btn-success w-100 mt-4" type="submit">✅ Submit Report</button>
      </form>
    </div>
  );
}
