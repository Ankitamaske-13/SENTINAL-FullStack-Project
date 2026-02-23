import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import AssetInventory from './pages/AssetInventory';
import RiskDetails from './pages/RiskDetails';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import RiskList from './pages/RiskList';
import Login from './pages/Login';
import Register from './pages/Register';
import AddRisk from './pages/AddRisk';
import EditRisk from './pages/EditRisk';

import './App.css'; 

function App() {
  // 1. Authentication State: Default is false (User must login)
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <div className="d-flex min-vh-100 bg-light">
        
        {/* 2. Conditional Sidebar: Only show if the analyst is authenticated */}
        {isLoggedIn && <Sidebar setIsLoggedIn={setIsLoggedIn} />}

        <main className="flex-grow-1" style={isLoggedIn ? { marginLeft: '280px' } : {}}>
          <div className={isLoggedIn ? "container-fluid py-4 px-4" : ""}>
            <Routes>
              
              {/* PUBLIC ROUTES */}
              <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
              <Route path="/register" element={<Register />} />

              {/* PROTECTED ROUTES: Using Ternary operators for security */}
              <Route 
                path="/" 
                element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/risks" 
                element={isLoggedIn ? <RiskList /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/risk/:id" 
                element={isLoggedIn ? <RiskDetails /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/assets" 
                element={isLoggedIn ? <AssetInventory /> : <Navigate to="/login" />} 
              />

              {/* Catch-all: Redirect unknown paths to Login or Dashboard */}
              <Route path="*" element={<Navigate to={isLoggedIn ? "/" : "/login"} />} />
              <Route path="/add-risk" element={<AddRisk />} />
              <Route path="/edit-risk/:id" element={<EditRisk />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;