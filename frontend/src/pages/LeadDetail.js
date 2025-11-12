import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const LeadDetail = () => {
  const { id } = useParams();
  const [lead, setLead] = useState(null);
  const [activity, setActivity] = useState({ type: 'Note', description: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLead();
  }, [id]);

  const fetchLead = async () => {
    try {
      const { data } = await api.get(`/leads/${id}`);
      setLead(data.data);
    } catch (error) {
      console.error('Failed to fetch lead:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await api.put(`/leads/${id}`, { status: newStatus });
      fetchLead();
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const handleAddActivity = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/activities/leads/${id}/activities`, activity);
      setActivity({ type: 'Note', description: '' });
      fetchLead();
    } catch (error) {
      console.error('Failed to add activity:', error);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!lead) return <div>Lead not found</div>;

  return (
    <div className="lead-detail">
      <div className="lead-header">
        <h1>{lead.name}</h1>
        <select value={lead.status} onChange={(e) => handleStatusChange(e.target.value)} className="status-select">
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
          <option value="Closed">Closed</option>
          <option value="Lost">Lost</option>
        </select>
      </div>

      <div className="lead-info">
        <p><strong>Company:</strong> {lead.company}</p>
        <p><strong>Email:</strong> {lead.email}</p>
        <p><strong>Phone:</strong> {lead.phone}</p>
        <p><strong>Source:</strong> {lead.lead_source}</p>
        <p><strong>Owner:</strong> {lead.owner?.name}</p>
      </div>

      <div className="activity-section">
        <h2>Activity Timeline</h2>
        
        <form onSubmit={handleAddActivity} className="activity-form">
          <select value={activity.type} onChange={(e) => setActivity({...activity, type: e.target.value})}>
            <option value="Note">Note</option>
            <option value="Call">Call</option>
            <option value="Meeting">Meeting</option>
            <option value="Follow-up">Follow-up</option>
          </select>
          <textarea
            placeholder="Add activity description..."
            value={activity.description}
            onChange={(e) => setActivity({...activity, description: e.target.value})}
            required
          />
          <button type="submit" className="btn-primary">Add Activity</button>
        </form>

        <div className="timeline">
          {lead.activities?.map(act => (
            <div key={act.activity_id} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <span className="activity-type">{act.type}</span>
                <p>{act.description}</p>
                <span className="activity-meta">{act.creator?.name} - {new Date(act.createdAt).toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LeadDetail;
