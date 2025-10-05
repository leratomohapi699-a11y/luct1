import React, {useState} from 'react';
import { register } from '../api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const nav = useNavigate();

  async function onSubmit(e){
    e.preventDefault();
    try{
      const res = await register({ name, email, password, role });
      localStorage.setItem('token', res.token);
      localStorage.setItem('user', JSON.stringify(res.user));
      nav('/');
    } catch(err){
      alert(err?.response?.data?.error || 'Register failed');
    }
  }

  return (
    <div className="card p-3">
      <h3>Register</h3>
      <form onSubmit={onSubmit}>
        <div className="mb-2">
          <label>Name</label>
          <input className="form-control" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div className="mb-2">
          <label>Email</label>
          <input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="mb-2">
          <label>Password</label>
          <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <div className="mb-2">
          <label>Role</label>
          <select className="form-control" value={role} onChange={e=>setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="lecturer">Lecturer</option>
            <option value="prl">PRL</option>
            <option value="pl">PL</option>
          </select>
        </div>
        <button className="btn btn-primary" type="submit">Register</button>
      </form>
    </div>
  )
}