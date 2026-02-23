// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { Lock, User, ShieldCheck } from 'lucide-react';

// const Login = ({ setIsLoggedIn }) => {
//   const [credentials, setCredentials] = useState({ username: '', password: '' });
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     // Professional Logic: In a real app, you'd validate with Spring Boot here.
//     // For now, we simulate a successful login.
//     setIsLoggedIn(true);
//     navigate('/');
//   };

//   return (
//     <div className="vh-100 d-flex align-items-center justify-content-center" 
//          style={{ 
//            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
//            color: 'white' 
//          }}>
//       <div className="card p-4 shadow-lg border-0" style={{ width: '400px', backgroundColor: '#ffffff', color: '#333' }}>
//         <div className="text-center mb-4">
//           <div className="bg-primary d-inline-block p-3 rounded-circle mb-3">
//             <ShieldCheck size={40} color="white" />
//           </div>
//           <h2 className="fw-bold text-dark">SENTINEL</h2>
//           <p className="text-muted">Secure Gateway Access</p>
//         </div>

//         <form onSubmit={handleLogin}>
//           <div className="mb-3">
//             <label className="form-label small fw-bold">USERNAME</label>
//             <div className="input-group">
//               <span className="input-group-text bg-light border-end-0"><User size={18} /></span>
//               <input 
//                 type="text" 
//                 className="form-control bg-light border-start-0" 
//                 placeholder="Enter your analyst ID"
//                 required
//                 onChange={(e) => setCredentials({...credentials, username: e.target.value})}
//               />
//             </div>
//           </div>

//           <div className="mb-4">
//             <label className="form-label small fw-bold">PASSWORD</label>
//             <div className="input-group">
//               <span className="input-group-text bg-light border-end-0"><Lock size={18} /></span>
//               <input 
//                 type="password" 
//                 className="form-control bg-light border-start-0" 
//                 placeholder="••••••••"
//                 required
//                 onChange={(e) => setCredentials({...credentials, password: e.target.value})}
//               />
//             </div>
//           </div>

//           <button type="submit" className="btn btn-primary w-100 py-2 fw-bold shadow-sm">
//             AUTHENTICATE
//           </button>
//         </form>

//         <div className="mt-4 text-center">
//           <p className="small text-muted">New Analyst? <Link to="/register" className="text-primary text-decoration-none">Request Access</Link></p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, User, ShieldCheck } from 'lucide-react';
import { loginUser } from '../api'; // Import the API function

const Login = ({ setIsLoggedIn }) => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState(''); // To handle login failures
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors

    try {
      // Real Logic: Calling your Spring Boot @PostMapping("/login")
      const response = await loginUser(credentials);
      
      if (response.status === 200) {
        // Store user info in localStorage if you want to keep them logged in
        localStorage.setItem('user', JSON.stringify(response.data));
        setIsLoggedIn(true);
        navigate('/');
      }
    } catch (err) {
      console.error("Login Error:", err);
      setError('Invalid Analyst ID or Password. Access Denied.');
    }
  };

  return (
    <div className="vh-100 d-flex align-items-center justify-content-center" 
         style={{ 
           background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
           color: 'white' 
         }}>
      <div className="card p-4 shadow-lg border-0" style={{ width: '400px', backgroundColor: '#ffffff', color: '#333' }}>
        <div className="text-center mb-4">
          <div className="bg-primary d-inline-block p-3 rounded-circle mb-3">
            <ShieldCheck size={40} color="white" />
          </div>
          <h2 className="fw-bold text-dark">SENTINEL</h2>
          <p className="text-muted">Secure Gateway Access</p>
        </div>

        {/* Show error message if login fails */}
        {error && <div className="alert alert-danger small py-2">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label small fw-bold">USERNAME</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0"><User size={18} /></span>
              <input 
                type="text" 
                className="form-control bg-light border-start-0" 
                placeholder="Enter your analyst ID"
                required
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label small fw-bold">PASSWORD</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0"><Lock size={18} /></span>
              <input 
                type="password" 
                className="form-control bg-light border-start-0" 
                placeholder="••••••••"
                required
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2 fw-bold shadow-sm">
            AUTHENTICATE
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="small text-muted">New Analyst? <Link to="/register" className="text-primary text-decoration-none">Request Access</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;