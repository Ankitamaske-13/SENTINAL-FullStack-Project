import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getRiskById, updateRisk } from '../api';
import { ChevronLeft, ShieldAlert, Save, Server } from 'lucide-react';

const EditRisk = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: '',
    assetName: '',
    severity: 'Medium',
    status: 'Open',
    description: '',
    fixSteps: ''
  });

  // 🔹 Load existing data
  useEffect(() => {
    getRiskById(id)
      .then(res => setFormData(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateRisk(id, formData);
      alert("Threat updated successfully!");
      navigate('/risks');
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  return (
    <div style={{ marginLeft: '10px', padding: '30px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      
      <button onClick={() => navigate('/risks')} className="btn btn-link text-decoration-none mb-3">
        <ChevronLeft size={18} /> Back to Landscape
      </button>

      <div className="card shadow-sm border-0">
        <div className="card-header bg-primary text-white p-3">
          <h4 className="mb-0 d-flex align-items-center gap-2">
            <ShieldAlert size={22} /> Edit Security Threat
          </h4>
        </div>

        <form onSubmit={handleSubmit} className="card-body p-4">
          <div className="row g-3">

            <div className="col-md-6">
              <label className="form-label fw-bold small">Threat Name</label>
              <input
                type="text"
                className="form-control"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold small">Target Asset</label>
              <input
                type="text"
                className="form-control"
                value={formData.assetName}
                onChange={(e) => setFormData({ ...formData, assetName: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold small">Severity</label>
              <select
                className="form-select"
                value={formData.severity}
                onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold small">Status</label>
              <select
                className="form-select"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            <div className="col-12">
              <label className="form-label fw-bold small">Description</label>
              <textarea
                className="form-control"
                rows="3"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-bold small">Fix Steps</label>
              <textarea
                className="form-control"
                rows="3"
                value={formData.fixSteps}
                onChange={(e) => setFormData({ ...formData, fixSteps: e.target.value })}
              />
            </div>

          </div>

          <div className="mt-4 pt-3 border-top d-flex justify-content-end">
            <button type="submit" className="btn btn-primary px-5 d-flex align-items-center gap-2 shadow">
              <Save size={18} /> Update Threat
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditRisk;