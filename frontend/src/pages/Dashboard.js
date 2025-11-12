import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import api from '../services/api';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const { data } = await api.get('/analytics/summary');
      setAnalytics(data.data);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  const statusData = {
    labels: analytics?.leadsByStatus.map(s => s.status) || [],
    datasets: [{
      data: analytics?.leadsByStatus.map(s => s.count) || [],
      backgroundColor: ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#F44336']
    }]
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Leads</h3>
          <p className="stat-value">{analytics?.totalLeads || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Conversion Rate</h3>
          <p className="stat-value">{analytics?.conversionRate || 0}%</p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Leads by Status</h3>
          <Pie data={statusData} />
        </div>
      </div>

      <div className="recent-activities">
        <h3>Recent Activities</h3>
        <div className="activity-list">
          {analytics?.recentActivities.map(activity => (
            <div key={activity.activity_id} className="activity-item">
              <span className="activity-type">{activity.type}</span>
              <span>{activity.description}</span>
              <span className="activity-meta">{activity.creator?.name} - {activity.lead?.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
