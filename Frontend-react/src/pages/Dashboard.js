import './dashboard.css';
import React, { useEffect, useState } from 'react';
import { fetchRisks } from '../api';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { ShieldCheck, Activity, AlertTriangle, Clock } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const [risks, setRisks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getDashboardData = async () => {
      try {
        const response = await fetchRisks();
        setRisks(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data", err);
        setLoading(false);
      }
    };
    getDashboardData();
  }, []);

  // --- Real-time Logic ---
  const criticalCount = risks.filter(r => r.severity === 'Critical').length;
  const highCount = risks.filter(r => r.severity === 'High').length;
  const mediumLowCount = risks.length - (criticalCount + highCount);

  // Calculate unique assets from the database
  const uniqueAssetCount = [...new Set(risks.map(r => r.assetName))].length;

  // Calculate real remediation rate (Resolved vs Total)
  const resolvedCount = risks.filter(r => r.status === 'Resolved').length;
  const remediationRate = risks.length > 0 
    ? Math.round((resolvedCount / risks.length) * 100) 
    : 0;

  // Get the 3 most recent entries for the activity feed
  const recentActivities = [...risks].reverse().slice(0, 3);

  const chartData = {
    labels: ['Critical', 'High', 'Medium/Low'],
    datasets: [{
      data: [criticalCount, highCount, mediumLowCount],
      backgroundColor: ['#dc3545', '#ffc107', '#0dcaf0'],
      hoverOffset: 10,
      borderWidth: 0,
    }],
  };

  if (loading) return <div className="p-5 text-light" style={{ marginLeft: '280px' }}>Loading Command Center...</div>;

  return (
    <div className="dashboard-container">
      <header className="mb-4">
        <h2 className="fw-bold text-light">Security Command Center</h2>
        <p className="text-secondary">Real-time threat intelligence and asset health</p>
      </header>

      {/* 1. Dynamic Metric Cards */}
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="metric-card blue-glow">
            <div className="icon-box bg-primary-subtle text-primary">
              <Activity />
            </div>
            <div>
              <p>Total Assets</p>
              <h3>{uniqueAssetCount}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="metric-card red-glow">
            <div className="icon-box bg-danger-subtle text-danger">
              <AlertTriangle />
            </div>
            <div>
              <p>Critical Threats</p>
              <h3 className="text-danger">{criticalCount}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="metric-card green-glow">
            <div className="icon-box bg-success-subtle text-success">
              <ShieldCheck />
            </div>
            <div>
              <p>Remediation Rate</p>
              <h3 className="text-success">{remediationRate}%</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* 2. Threat Chart */}
        <div className="col-lg-5">
          <div className="glass-card">
            <h5 className="mb-4 text-light fw-bold">Severity Distribution</h5>
            <div className="chart-box" style={{ height: '300px' }}>
              {risks.length > 0 ? (
                <Doughnut data={chartData} options={{ maintainAspectRatio: false, plugins: { legend: { labels: { color: '#fff' } } } }} />
              ) : (
                <div className="text-center text-muted pt-5">No Data Available</div>
              )}
            </div>
          </div>
        </div>

        {/* 3. Live Activity Feed */}
        <div className="col-lg-7">
          <div className="glass-card">
            <h5 className="mb-4 text-light fw-bold d-flex align-items-center gap-2">
              <Clock size={20} className="text-info" /> Recent System Logs
            </h5>

            {recentActivities.length > 0 ? recentActivities.map((risk) => (
              <div className="activity-item border-bottom border-secondary border-opacity-25 pb-3 mb-3" key={risk.id}>
                <div className="d-flex justify-content-between align-items-center">
                  <strong className="text-light">{risk.name}</strong>
                  <span className={`badge ${
                    risk.status === 'Resolved' ? 'bg-success' : 
                    risk.status === 'Open' ? 'bg-danger' : 'bg-warning text-dark'
                  }`}>
                    {risk.status}
                  </span>
                </div>
                <div className="small text-secondary mt-1">
                  Asset: <code className="text-info">{risk.assetName}</code> • Severity: {risk.severity}
                </div>
              </div>
            )) : (
              <p className="text-muted">No recent activity detected.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;