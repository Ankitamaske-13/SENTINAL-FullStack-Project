import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createRisk } from '../api';
import { ChevronLeft, ShieldAlert, Save, Server, FileText } from 'lucide-react';

const AddRisk = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    assetName: '',
    severity: 'Medium',
    status: 'Open',
    description: '',
    fixSteps: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createRisk(formData);
      alert("New vulnerability reported successfully!");
      navigate('/risks');
    } catch (err) {
      console.error("Failed to report threat", err);
    }
  };

  return (
    <div style={{ marginLeft: '10px', padding: '30px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <button onClick={() => navigate('/risks')} className="btn btn-link text-decoration-none p-0 mb-3 d-flex align-items-center gap-1">
        <ChevronLeft size={18} /> Back to Landscape
      </button>

      <div className="card shadow-sm border-0">
        <div className="card-header bg-primary text-white p-3">
          <h4 className="mb-0 d-flex align-items-center gap-2">
            <ShieldAlert size={22} /> Report New Security Threat
          </h4>
        </div>
        <form onSubmit={handleSubmit} className="card-body p-4">
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-bold small">Threat Name</label>
              <div className="input-group">
                <span className="input-group-text"><ShieldAlert size={16}/></span>
                <input type="text" className="form-control" placeholder="e.g. SQL Injection" required
                  onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold small">Target Asset (Hostname)</label>
              <div className="input-group">
                <span className="input-group-text"><Server size={16}/></span>
                <input type="text" className="form-control" placeholder="e.g. Finance-DB-01" required
                  onChange={(e) => setFormData({...formData, assetName: e.target.value})} />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold small">Severity Level</label>
              <select className="form-select" onChange={(e) => setFormData({...formData, severity: e.target.value})}>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="col-12">
              <label className="form-label fw-bold small">Threat Description</label>
              <textarea className="form-control" rows="3" placeholder="Describe the vulnerability details..."
                onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
            </div>

            <div className="col-12">
              <label className="form-label fw-bold small">Remediation Steps (Fix)</label>
              <textarea className="form-control font-monospace" rows="3" placeholder="Step 1: Update package... Step 2: Restart service..."
                onChange={(e) => setFormData({...formData, fixSteps: e.target.value})}></textarea>
            </div>
          </div>

          <div className="mt-4 pt-3 border-top d-flex justify-content-end">
            <button type="submit" className="btn btn-primary px-5 d-flex align-items-center gap-2 shadow">
              <Save size={18} /> Submit to Registry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRisk;