import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

function authHeaders(){
  const token = localStorage.getItem('token');
  return token ? { headers: { Authorization: 'Bearer ' + token } } : {};
}

export async function register(user){
  const res = await axios.post(API_BASE + '/api/auth/register', user);
  return res.data;
}
export async function login(creds){
  const res = await axios.post(API_BASE + '/api/auth/login', creds);
  return res.data;
}
export async function me(){
  const res = await axios.get(API_BASE + '/api/auth/me', authHeaders());
  return res.data;
}

export async function fetchReports(q){
  let url = API_BASE + '/api/reports';
  if(q) url += '?q=' + encodeURIComponent(q);
  const res = await axios.get(url);
  return res.data;
}
export async function fetchTotals(){
  const res = await axios.get(API_BASE + '/api/reports/totals');
  return res.data;
}
export async function createReport(body){
  const res = await axios.post(API_BASE + '/api/reports', body);
  return res.data;
}
export function exportReportsUrl(){
  return (import.meta.env.VITE_API_BASE || 'http://localhost:5000') + '/api/reports/export';
}

export async function fetchCourses(){ const res = await axios.get(API_BASE + '/api/courses'); return res.data; }
export async function createCourse(body){ const token = localStorage.getItem('token'); const res = await axios.post(API_BASE + '/api/courses', body, { headers: { Authorization: 'Bearer ' + token }}); return res.data; }
export async function assignCourse(courseId, userId){ const token = localStorage.getItem('token'); const res = await axios.put(API_BASE + `/api/courses/${courseId}/assign`, { userId }, { headers: { Authorization: 'Bearer ' + token }}); return res.data; }

export async function fetchClasses(){ const res = await axios.get(API_BASE + '/api/classes'); return res.data; }
export async function createClass(body){ const token = localStorage.getItem('token'); const res = await axios.post(API_BASE + '/api/classes', body, { headers: { Authorization: 'Bearer ' + token }}); return res.data; }

export async function fetchUsers(){ const res = await axios.get(API_BASE + '/api/users'); return res.data; }
