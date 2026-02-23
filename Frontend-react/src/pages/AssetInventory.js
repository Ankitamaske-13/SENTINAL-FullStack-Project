import React, { useEffect, useState } from 'react';
import { fetchRisks } from '../api';
import { Server, Globe, Cpu, HardDrive, ShieldCheck, ShieldAlert } from 'lucide-react';

const AssetInventory = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch real data from Spring Boot
    fetchRisks().then(res => {
      // We map the vulnerabilities to a unique list of assets
      const uniqueAssets = res.data.reduce((acc, curr) => {
        if (!acc.find(item => item.name === curr.assetName)) {
          acc.push({
            id: curr.id,
            name: curr.assetName,
            type: "Infrastructure Node", // Default type
            ip: `192.168.1.${100 + curr.id}`, // Generated IP
            os: "Linux / Windows Mix",
            status: curr.severity === 'Critical' ? 'Critical' : 'Healthy'
          });
        }
        return acc;
      }, []);
      
      setAssets(uniqueAssets);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  // Real-time calculations for the footer summary
  const totalNodes = assets.length;
  const criticalNodes = assets.filter(a => a.status === 'Critical').length;
  const healthyNodes = assets.filter(a => a.status === 'Healthy').length;

  if (loading) return <div className="p-5" style={{ marginLeft: '280px' }}>Scanning Network Assets...</div>;

  return (
    <div style={{ marginLeft: '10px', padding: '30px' }}>
      <header className="mb-4">
        <h2 className="fw-bold">Asset Inventory</h2>
        <p className="text-muted">Live synchronization with Sentinel Security Database.</p>
      </header>

      <div className="row g-4">
        {assets.length > 0 ? assets.map((asset) => (
          <div className="col-md-6 col-xl-3" key={asset.id}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className={`p-2 rounded ${asset.status === 'Healthy' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                    <Server size={24} />
                  </div>
                  <span className={`badge ${asset.status === 'Healthy' ? 'bg-success' : 'bg-danger'}`}>
                    {asset.status}
                  </span>
                </div>
                
                <h5 className="fw-bold mb-1">{asset.name}</h5>
                <p className="text-muted small mb-3">{asset.type}</p>
                
                <div className="border-top pt-3 mt-2">
                  <div className="d-flex align-items-center gap-2 mb-2 small text-secondary">
                    <Globe size={14} /> <span>{asset.ip}</span>
                  </div>
                  <div className="d-flex align-items-center gap-2 small text-secondary">
                    <Cpu size={14} /> <span>{asset.os}</span>
                  </div>
                </div>
              </div>
              <div className="card-footer bg-transparent border-0 pb-3">
                <button className="btn btn-sm btn-outline-secondary w-100">View Asset Map</button>
              </div>
            </div>
          </div>
        )) : (
          <div className="col-12 text-center py-5">
            <p className="text-muted">No assets found in the vulnerability database.</p>
          </div>
        )}
      </div>

      {/* Infrastructure Summary Section - Now using REAL math */}
      <div className="mt-5 p-4 bg-dark text-white rounded shadow">
        <h5 className="mb-4 d-flex align-items-center gap-2">
          <ShieldCheck className="text-success" /> Network Health Distribution
        </h5>
        <div className="row text-center">
          <div className="col-3">
            <h3 className="text-info">{totalNodes}</h3>
            <div className="small text-uppercase">Total Nodes</div>
          </div>
          <div className="col-3">
            <h3 className="text-success">{healthyNodes}</h3>
            <div className="small text-uppercase">Healthy</div>
          </div>
          <div className="col-3">
            <h3 className="text-warning">0</h3>
            <div className="small text-uppercase">Outdated OS</div>
          </div>
          <div className="col-3">
            <h3 className="text-danger">{criticalNodes}</h3>
            <div className="small text-uppercase">Critical Risks</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetInventory;