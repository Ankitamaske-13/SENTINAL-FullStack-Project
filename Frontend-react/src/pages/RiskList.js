import React, { useEffect, useState } from 'react';
import { fetchRisks, API } from '../api';
import { Link } from 'react-router-dom'; // Added for navigation
import { Plus, Search, Filter, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';

const RiskList = () => {
  const [risks, setRisks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSeverity, setFilterSeverity] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const risksPerPage = 10;

  const loadRisks = () => {
    fetchRisks().then(res => setRisks(res.data)).catch(err => console.error(err));
  };

  useEffect(() => {
    loadRisks();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this threat record?")) {
      try {
        await API.delete(`/vulnerabilities/${id}`);
        loadRisks(); // Refresh list after delete
      } catch (err) {
        console.error("Delete failed", err);
      }
    }
  };

  const filteredRisks = risks.filter(risk => {
    const matchesSearch = risk.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          risk.assetName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = filterSeverity === "All" || risk.severity === filterSeverity;
    return matchesSearch && matchesSeverity;
  });

  const indexOfLastRisk = currentPage * risksPerPage;
  const indexOfFirstRisk = indexOfLastRisk - risksPerPage;
  const currentRisks = filteredRisks.slice(indexOfFirstRisk, indexOfLastRisk);
  const totalPages = Math.ceil(filteredRisks.length / risksPerPage);

  return (
    
    <div style={{ marginLeft: '10px', padding: '30px' }}>
      
      <div className="d-flex justify-content-between align-items-center mb-4">
  <h3 className="fw-bold mb-0">Active Threat Landscape</h3>
  <Link to="/add-risk" className="btn btn-primary d-flex align-items-center gap-2 shadow-sm">
    <Plus size={18} /> Report New Threat
  </Link>
</div>

      <div className="card shadow-sm border-0 p-3 mb-4 bg-white">
        <div className="row g-3">
          <div className="col-md-6 position-relative">
            <Search className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" size={18} />
            <input 
              type="text" 
              className="form-control ps-5" 
              placeholder="Search by Asset or Vulnerability..." 
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="col-md-4 d-flex align-items-center gap-2">
            <Filter size={18} className="text-muted" />
            <select className="form-select" onChange={(e) => setFilterSeverity(e.target.value)}>
              <option value="All">All Severities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0">
        <table className="table table-hover align-middle mb-0 bg-white">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Risk Title</th>
              <th>Target Asset</th>
              <th>Severity</th>
              <th>Status</th>
              <th className="text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            {currentRisks.map(risk => (
              <tr key={risk.id}>
                <td><span className="text-muted small">#{risk.id}</span></td>
                <td className="fw-bold text-dark">{risk.name}</td>
                <td><code className="bg-light p-1 rounded text-primary">{risk.assetName}</code></td>
                <td>
                  <span className={`badge rounded-pill p-2 ${
                    risk.severity === 'Critical' ? 'bg-danger' : 
                    risk.severity === 'High' ? 'bg-warning text-dark' : 'bg-info text-dark'
                  }`}>
                    {risk.severity}
                  </span>
                </td>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <div className={`rounded-circle bg-${risk.status === 'Open' ? 'danger' : risk.status === 'In Progress' ? 'warning' : 'success'}`} style={{width:8, height:8}}></div>
                    <span className="small fw-bold text-uppercase">{risk.status}</span>
                  </div>
                </td>
                <td className="text-end">
                  <div className="d-flex justify-content-end gap-2">
                    {/* <Link to={`/risks/${risk.id}`} className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1">
                      <Eye size={14} /> View
                    </Link> */}
                    <Link to={`/edit-risk/${risk.id}`} className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1">
                     Edit
                    </Link>
                    <button onClick={() => handleDelete(risk.id)} className="btn btn-sm btn-outline-danger">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="card-footer bg-white d-flex justify-content-between align-items-center py-3">
          <span className="text-muted small">Showing {indexOfFirstRisk + 1} to {Math.min(indexOfLastRisk, filteredRisks.length)} of {filteredRisks.length} threats</span>
          <div className="btn-group">
            <button className="btn btn-outline-secondary btn-sm" disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>
              <ChevronLeft size={16} />
            </button>
            <button className="btn btn-outline-secondary btn-sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => prev + 1)}>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskList;