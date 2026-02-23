import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API, updateRiskStatus } from '../api';
import { ChevronLeft, Server, ShieldCheck, Terminal, Save, ShieldAlert } from 'lucide-react';

const RiskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [risk, setRisk] = useState(null);
  const [newStatus, setNewStatus] = useState("");

  useEffect(() => {
    // Directly fetch the specific risk by ID from your @GetMapping("/{id}")
    API.get(`/vulnerabilities/${id}`)
      .then(res => {
        setRisk(res.data);
        setNewStatus(res.data.status);
      })
      .catch(err => {
        console.error("Error fetching risk details:", err);
        alert("Risk not found!");
        navigate('/risks');
      });
  }, [id, navigate]);

  const handleUpdate = async () => {
    try {
      await updateRiskStatus(id, newStatus);
      alert("Security status updated successfully!");
      navigate('/risks');
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  if (!risk) return <div className="p-5" style={{ marginLeft: '280px' }}>Analyzing Threat Data...</div>;

  return (
    <div style={{ marginLeft: '280px', padding: '30px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <button onClick={() => navigate('/risks')} className="btn btn-link text-decoration-none p-0 mb-3 d-flex align-items-center gap-1 text-primary">
        <ChevronLeft size={18} /> Back to Threat Landscape
      </button>
      
      <div className="d-flex justify-content-between align-items-start mb-4">
        <div>
          <h2 className="fw-bold text-dark">{risk.name}</h2>
          <span className={`badge p-2 bg-${risk.severity === 'Critical' ? 'danger' : 'warning text-dark'} me-2`}>
            {risk.severity} Severity
          </span>
          <span className="text-muted fw-bold">CASE_ID: #{risk.id}</span>
        </div>
        <div className="text-end">
           <div className="small text-muted mb-1">Current Status</div>
           <span className={`badge p-2 ${risk.status === 'Resolved' ? 'bg-success' : 'bg-primary'}`}>
             {risk.status.toUpperCase()}
           </span>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 h-100 p-4">
            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2 text-dark">
              <Server size={20} className="text-primary" /> Affected Asset
            </h5>
            <div className="bg-light p-3 rounded border">
              <div className="mb-2"><strong>Hostname:</strong> <code className="text-danger">{risk.assetName}</code></div>
              <div className="mb-2"><strong>IP Address:</strong> 10.0.0.{100 + parseInt(risk.id)}</div>
              <div className="mb-2"><strong>OS Family:</strong> Linux / Unix</div>
              <div><strong>Network Zone:</strong> Internal-DMZ</div>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card shadow-sm border-0 h-100 p-4">
            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2 text-dark">
              <ShieldAlert size={20} className="text-primary" /> Threat Intelligence
            </h5>
            <p className="text-muted mb-4">{risk.description || "No description provided."}</p>
            <h6 className="fw-bold mb-2"><Terminal size={18} className="me-2" /> Remediation Commands</h6>
            <div className="bg-dark text-info p-3 rounded font-monospace shadow-sm" style={{ whiteSpace: 'pre-wrap' }}>
              {risk.fixSteps || "# No automated fix steps available."}
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0 mt-4 p-4 bg-white border-start border-4 border-primary">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-3">
            <label className="fw-bold text-dark">Update Analyst Action:</label>
            <select 
              className="form-select w-auto shadow-sm" 
              value={newStatus} 
              onChange={(e) => setNewStatus(e.target.value)}
            >
              <option value="Open">Open (Unresolved)</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved (Patched)</option>
            </select>
          </div>
          <button onClick={handleUpdate} className="btn btn-primary d-flex align-items-center gap-2 px-4 shadow">
            <Save size={18} /> Commit Status Change
          </button>
        </div>
      </div>
    </div>
  );
};

export default RiskDetails;