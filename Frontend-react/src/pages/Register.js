import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldPlus, User, Lock } from 'lucide-react';
import { registerUser } from '../api';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await registerUser(formData);
      alert("Registration Successful! Please Login.");
      navigate('/login');
    } catch (err) {
      alert("Registration Failed.");
    }
  };

  return (
    <div className="vh-100 d-flex align-items-center justify-content-center" style={{ background: '#0f172a' }}>
      <div className="card p-4 shadow-lg" style={{ width: '400px' }}>
        <div className="text-center mb-4">
          <ShieldPlus size={40} className="text-primary mb-2" />
          <h2 className="fw-bold">Register Analyst</h2>
        </div>
        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="small fw-bold">USERNAME</label>
            <input className="form-control" required onChange={(e) => setFormData({...formData, username: e.target.value})} />
          </div>
          <div className="mb-3">
            <label className="small fw-bold">PASSWORD</label>
            <input type="password" className="form-control" required onChange={(e) => setFormData({...formData, password: e.target.value})} />
          </div>
          <button type="submit" className="btn btn-primary w-100 fw-bold">CREATE ACCOUNT</button>
        </form>
      </div>
    </div>
  );
};

export default Register;