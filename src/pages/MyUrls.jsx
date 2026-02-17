import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { urlAPI } from '../services/api';

function MyUrls() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null); // { id, shortCode }
  const navigate = useNavigate();

  useEffect(() => {
    fetchUrls();
  }, []);

  const fetchUrls = async () => {
    try {
      const response = await urlAPI.getMyUrls();
      const sorted = Array.isArray(response.data)
        ? [...response.data].sort((a, b) => {
          const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return tb - ta;
        })
        : response.data;
      setUrls(sorted);
    } catch (err) {
      setError('Failed to fetch URLs');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (shortUrl, id) => {
    navigator.clipboard.writeText(shortUrl);
    setCopiedId(id);

    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const openDeleteModal = (id, shortCode) => {
    setDeleteTarget({ id, shortCode });
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setDeleteTarget(null);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await urlAPI.deleteUrl(deleteTarget.shortCode);
      setUrls(prev => prev.filter(u => (u.id || u._id) !== deleteTarget.id));
    } catch (err) {
      console.error('Delete failed', err);
    } finally {
      closeDeleteModal();
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatus = (expiresAt) => {
    if (!expiresAt) return 'active';
    return new Date(expiresAt) > new Date() ? 'active' : 'expired';
  };



  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="container">
          <div className="loading">Loading your URLs...</div>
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
        </div>
      </div>
    );
  }

  if (urls.length === 0) {
    return (
      <div>
        <Navbar />
        <div className="container">
          <div className="page-header">
            <button className="back-button" onClick={() => navigate('/')}>&lt;</button>
            <h1 className="page-title">My URLs</h1>
          </div>
          <div className="empty-state">
            <div className="empty-icon">🔗</div>
            <div className="empty-text">No URLs yet</div>
            <div className="empty-subtext">Start by shortening your first URL!</div>
            <button
              className="btn-primary"
              style={{ marginTop: '20px', width: '220px' }}
              onClick={() => navigate('/')}
            >
              🚀 Start Shortening
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <button className="back-button" onClick={() => navigate('/')}>&lt;</button>
          <h1 className="page-title">My URLs</h1>
        </div>
        {showDeleteModal && (
          <div className="confirm-modal-overlay">
            <div className="confirm-modal">
              <h3>Are you sure?</h3>
              <p>This cannot be undone.</p>
              <div className="confirm-actions">
                <button className="btn-icon" onClick={closeDeleteModal}>Cancel</button>
                <button className="btn-icon btn-icon-delete" onClick={confirmDelete}>Delete</button>
              </div>
            </div>
          </div>
        )}
        <div className="url-grid">
          {urls.map((url) => {
            const status = getStatus(url.expiresAt);
            const shortUrl = url.shortUrl;
            const shortCode = shortUrl.split('/').pop();

            return (
              <div key={url.id || url._id} className="url-item">
                <div className="url-header">
                  <div className="url-details">
                    <a
                      href={shortUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="url-short"
                    >
                      {shortUrl}
                    </a>
                    <div className="url-original" title={url.originalUrl}>
                      {url.originalUrl}
                    </div>
                  </div>
                  <div className="url-actions">
                    <button
                      onClick={() => handleCopy(shortUrl, url.id)}
                      className={`btn-icon ${copiedId === url.id ? 'copied' : ''}`}
                    >
                      {copiedId === url.id ? '✓ URL Copied' : '📋 Copy URL'}
                    </button>
                    <button
                      onClick={() => navigate(`/analytics/${shortCode}`)}
                      className="btn-icon"
                    >
                      📊 View Analytics
                    </button>
                    <button
                      onClick={() => openDeleteModal(url.id || url._id, shortCode)}
                      className="btn-icon btn-icon-delete"
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>

                <div className="url-stats">
                  <div className="stat-item">
                    Clicks: <span className="stat-value">{url.clicks}</span>
                  </div>
                  <div className="stat-item">
                    Created: <span className="stat-value">{formatDate(url.createdAt)}</span>
                  </div>
                  {url.expiresAt && (
                    <div className="stat-item">
                      Expires: <span className="stat-value">{formatDate(url.expiresAt)}</span>
                    </div>
                  )}
                  <div className="stat-item">
                    <span className={`status-badge status-${status}`}>
                      {status === 'active' ? 'Active' : 'Expired'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MyUrls;
