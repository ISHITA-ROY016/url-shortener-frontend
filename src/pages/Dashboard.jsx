import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { urlAPI } from '../services/api';

function Dashboard() {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [expiryYears, setExpiryYears] = useState('');


  const isAuthenticated = localStorage.getItem('token') !== null;

  const handleShorten = async (e) => {
    e.preventDefault();
    setError('');
    setShortUrl(null);
    setLoading(true);

    try {
      const expiry =
        isAuthenticated && expiryYears
          ? new Date(
            new Date().setFullYear(
              new Date().getFullYear() + Number(expiryYears)
            )
          )
          : null;

      const response = await urlAPI.shortenUrl(originalUrl, expiry);
      setShortUrl(response.data);
      setOriginalUrl('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to shorten URL. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl.shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1 className="page-title">Shorten Your URL</h1>

        <div className="card">
          <form onSubmit={handleShorten} className="shorten-form">
            <div className='shorten-row'>
              <input
                type="url"
                className="shorten-input"
                placeholder="Enter your long URL here..."
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                required
              />
              <button type="submit" className="btn-shorten" disabled={loading}>
                {loading ? 'Shortening...' : 'Shorten'}
              </button>
            </div>
            {isAuthenticated && (
              <div className="expiry-row">
                <label id="expiry-label" className="expiry-label">
                  Store URL for:
                </label>

                <select id='expiry-dropdown'
                  value={expiryYears}
                  onChange={(e) => setExpiryYears(e.target.value)}
                  className="expiry-dropdown"
                >
                  <option value="">Default (3 years)</option>
                  <option value="1">1 year</option>
                  <option value="3">3 years</option>
                  <option value="5">5 years</option>
                </select>
              </div>
            )}
          </form>

          {!isAuthenticated && (
            <div className="info-message">
              Login to save URLs and view analytics later.
            </div>
          )}

          {error && <div className="error-message">{error}</div>}

          {shortUrl && (
            <div className="result-card">
              <div className="result-label">Your shortened URL</div>
              <div className="result-url">
                <a
                  href={shortUrl.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="result-link"
                >
                  {shortUrl.shortUrl}
                </a>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={handleCopy}
                    className={`btn-copy ${copied ? 'copied' : ''}`}
                  >
                    {copied ? '✓ Copied!' : 'Copy'}
                  </button>

                  <a
                    href={shortUrl.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-copy btn-copy-a"
                  >
                    Redirect
                  </a>
                </div>

              </div>
              {shortUrl.expiresAt && (
                <div className="result-info">
                  Expires: {formatDate(shortUrl.expiresAt)}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="card-title">How it works</h2>
          <div style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            <p>1. Paste your long URL above</p>
            <p>2. Click "Shorten" to generate a short link</p>
            <p>3. Copy and share your shortened URL</p>
            <p>4. Track clicks and analytics in "My URLs"</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
