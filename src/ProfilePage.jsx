import { useState } from 'react';
import './ProfilePage.css';

export default function ProfilePage({ userEmail, role = 'Buyer', onComplete, onCancel }) {
  const isSeller = role === 'Seller';

  const [form, setForm] = useState({
    name: '',
    email: userEmail || '',
    phone: '',
    company: '',
    iecCode: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'iecCode' ? value.toUpperCase() : value,
    }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid phone number (at least 10 digits).');
      return;
    }

    const cleanedIec = form.iecCode.trim();
    if (isSeller && !cleanedIec) {
      setError('IEC Code is mandatory for Sellers to access the Seller Portal.');
      return;
    }
    if (cleanedIec && !/^[A-Z0-9]{10}$/.test(cleanedIec)) {
      setError('IEC Code must be exactly 10 alphanumeric characters (e.g., ABCDE1234F).');
      return;
    }

    // Save registered profile locally keyed by email so returning users stay verified
    try {
      localStorage.setItem(`md_profile_${form.email.trim().toLowerCase()}`, JSON.stringify({
        ...form,
        role,
        registeredAt: new Date().toISOString(),
      }));
    } catch {
      // Ignore storage quota errors
    }

    onComplete(form);
  };

  return (
    <div className="pf-overlay">
      <div className="pf-card">
        <div className="pf-header">
          <img src="/logo.png" alt="MD Exports" />
          <div>
            <span className="pf-badge">{role} Verification</span>
            <h1 className="pf-title">Complete Your Profile</h1>
            <p className="pf-subtitle">
              Your email &amp; password are verified. Register below to enter the {role} Portal.
            </p>
          </div>
        </div>

        <form className="pf-form" onSubmit={handleSubmit} noValidate>
          {error && <div className="pf-error">{error}</div>}

          <div className="pf-group">
            <label className="pf-label" htmlFor="pf-name">
              <span>Full Name</span>
              <span className="pf-req">* Required</span>
            </label>
            <input
              id="pf-name"
              name="name"
              type="text"
              className="pf-input"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="pf-row">
            <div className="pf-group">
              <label className="pf-label" htmlFor="pf-email">
                <span>Email ID</span>
                <span className="pf-req">* Verified</span>
              </label>
              <input
                id="pf-email"
                name="email"
                type="email"
                className={`pf-input ${userEmail ? 'readonly' : ''}`}
                value={form.email}
                onChange={handleChange}
                readOnly={Boolean(userEmail)}
              />
            </div>

            <div className="pf-group">
              <label className="pf-label" htmlFor="pf-phone">
                <span>Phone Number</span>
                <span className="pf-req">* Required</span>
              </label>
              <input
                id="pf-phone"
                name="phone"
                type="tel"
                className="pf-input"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="pf-group">
            <label className="pf-label" htmlFor="pf-company">
              <span>Company Name</span>
              <span className="pf-opt">Optional</span>
            </label>
            <input
              id="pf-company"
              name="company"
              type="text"
              className="pf-input"
              value={form.company}
              onChange={handleChange}
            />
          </div>

          <div className="pf-group">
            <label className="pf-label" htmlFor="pf-iec">
              <span>IEC Code (Import Export Code)</span>
              {isSeller ? (
                <span className="pf-req">* Mandatory for Seller</span>
              ) : (
                <span className="pf-opt">Optional for Buyer</span>
              )}
            </label>
            <input
              id="pf-iec"
              name="iecCode"
              type="text"
              maxLength={10}
              className="pf-input"
              value={form.iecCode}
              onChange={handleChange}
            />
            <span className="pf-hint">
              {isSeller
                ? 'Required by DGFT compliance before listing or exporting goods.'
                : 'Add your 10-character IEC if importing in bulk containers.'}
            </span>
          </div>

          <div className="pf-actions">
            <button type="button" className="pf-cancel" onClick={onCancel}>
              Back
            </button>
            <button type="submit" className="pf-submit">
              Save &amp; Enter {role} Portal &rarr;
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

