import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Navbar from '../components/Navbar';
import { urlAPI } from '../services/api';

function Analytics() {
  const { shortCode } = useParams();
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [timeSeries, setTimeSeries] = useState([]);
  const [interval, setInterval] = useState('DAILY');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, [shortCode]);

  useEffect(() => {
    if (analytics) {
      fetchTimeSeries(interval);
    }
  }, [interval, analytics]);

  const fetchAnalytics = async () => {
    try {
      const response = await urlAPI.getAnalytics(shortCode);
      setAnalytics(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch analytics');
      setLoading(false);
    }
  };

  const fetchTimeSeries = async (selectedInterval) => {
    try {
      const response = await urlAPI.getTimeSeries(shortCode, selectedInterval);
      setTimeSeries(response.data);
    } catch (err) {
      console.error('Failed to fetch time series data');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(analytics.shortUrl);
    setCopiedId(analytics.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatChartDate = (period) => {
    const date = new Date(period);

    if (interval === 'DAILY') {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }

    return period;
  };



  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="container">
          <div className="loading">Loading analytics...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Navbar />
        <div className="container">
          <div className="error-message">{error}</div>
          <button onClick={() => navigate('/my-urls')} className="btn-primary" style={{ marginTop: '20px' }}>
            Back to My URLs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="analytics-header">
          <div className="page-header">
            <button className="back-button" onClick={() => navigate('/my-urls')}>&lt;</button>
            <h1 className="page-title">Analytics</h1>
          </div>
          <div className="analytics-url">
            {analytics.shortUrl}
            <button
              onClick={() => handleCopy()}
              className={`btn-icon ${copiedId === analytics.id ? 'copied' : ''}`}
              style={{ marginLeft: '12px' }}
            >
              {copiedId === analytics.id ? '✓ URL Copied' : '📋 Copy URL'}
            </button>
          </div>
          <div className="analytics-original">{analytics.originalUrl}</div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total Clicks</div>
            <div className="stat-number">{analytics.clicks}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Status</div>
            <div className={`status-badge status-${analytics.status === 'ACTIVE' ? 'active' : 'expired'}`} style={{ marginTop: '8px' }}>
              {analytics.status}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Created</div>
            <div style={{ fontSize: '16px', marginTop: '8px', color: 'var(--text-secondary)' }}>
              {formatDate(analytics.createdAt)}
            </div>
          </div>
          {analytics.expiresAt && (
            <div className="stat-card">
              <div className="stat-label">Expires</div>
              <div style={{ fontSize: '16px', marginTop: '8px', color: 'var(--text-secondary)' }}>
                {formatDate(analytics.expiresAt)}
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="card-title">Click Trends</h2>

          <div className="chart-controls">
            <button
              className={`btn-interval ${interval === 'DAILY' ? 'active' : ''}`}
              onClick={() => setInterval('DAILY')}
            >
              Daily
            </button>
            <button
              className={`btn-interval ${interval === 'WEEKLY' ? 'active' : ''}`}
              onClick={() => setInterval('WEEKLY')}
            >
              Weekly
            </button>
            <button
              className={`btn-interval ${interval === 'MONTHLY' ? 'active' : ''}`}
              onClick={() => setInterval('MONTHLY')}
            >
              Monthly
            </button>
          </div>

          {timeSeries.length > 0 ? (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={timeSeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis
                    dataKey="period"
                    tickFormatter={formatChartDate}
                    stroke="#a0a0a0"
                  />
                  <YAxis stroke="#a0a0a0" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      border: '1px solid #333',
                      borderRadius: '8px'
                    }}
                    labelFormatter={formatChartDate}
                  />
                  <Line
                    type="monotone"
                    dataKey="clicks"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="empty-state" style={{ padding: '40px' }}>
              <div className="empty-text">No click data available yet</div>
              <div className="empty-subtext">Share your link to start tracking clicks</div>
            </div>
          )}
        </div>

        <button onClick={() => navigate('/my-urls')} className="btn-primary">
          Back to My URLs
        </button>
      </div>
    </div>
  );
}

export default Analytics;
