import { api } from './api';
import React, { useState } from 'react';
import './Login.css';

export default function Login({ onLoginSuccess }) {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [formData, setFormData] = useState({
    fullName: '',
    role: 'Buyer',
    companyName: '',
    iecCode: '',
    email: '',
    password: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });

  const isSignUp = mode === 'signup';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'iecCode' ? value.toUpperCase() : value,
    }));
  };

  const switchTab = (newMode) => {
    setMode(newMode);
    setStatus({ type: '', message: '' });
  };

  const showForgotMessage = () => {
    setStatus({
      type: 'success',
      message: 'To reset your password, contact mdimpexports@gmail.com or WhatsApp +91 9952455610.',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = formData.email.trim();
    const password = formData.password;
    setStatus({ type: '', message: '' });

    if (isSignUp) {
      const iec = formData.iecCode.trim().toUpperCase();
      if (formData.role !== 'Admin' && iec.length !== 10) {
        setStatus({
          type: 'error',
          message: 'Please enter a valid 10-character IEC Code to register.',
        });
        return;
      }

      try {
        const res = await api.register(email, password, formData.role);
        await api.saveProfile({
          email,
          name: formData.fullName,
          company: formData.companyName,
          iecCode: iec,
          role: formData.role,
        });
        if (onLoginSuccess) {
          onLoginSuccess(res.email || email, res.role || formData.role);
        } else {
          setStatus({
            type: 'success',
            message: `Account created for ${formData.role} (${email}, IEC: ${iec || 'N/A'}).`,
          });
        }
      } catch (err) {
        setStatus({
          type: 'error',
          message: err.message || 'Registration failed.',
        });
      }
    } else {
      try {
        const res = await api.login(email, password);
        if (onLoginSuccess) {
          onLoginSuccess(res.email || email, res.role);
        } else {
          setStatus({
            type: 'success',
            message: `Signed in as ${res.email || email}. Welcome back!`,
          });
        }
      } catch (err) {
        setStatus({
          type: 'error',
          message: err.message || 'Invalid email or password.',
        });
      }
    }
  };

  return (
    <div className="md-page">
      {/* Top Navigation */}
      <header className="md-header">
        <a href="#top" className="md-brand-circles" style={{ gap: '12px' }}>
          <img
            src="/logo.png"
            alt="MD EXPORTS Logo"
            style={{
              height: '44px',
              width: 'auto',
              borderRadius: '6px',
              objectFit: 'contain',
            }}
          />
          <span style={{ fontFamily: "'Anton', 'Impact', sans-serif", fontSize: "28px", fontWeight: 400, letterSpacing: "0.06em", color: "#0A192F" }}>MD EXPORTS</span>
        </a>

        <nav className="md-nav-pills">
          <button className="md-pill pill-lime" type="button">Products</button>
          <button
            className="md-pill pill-grey"
            type="button"
            onClick={() => onLoginSuccess && onLoginSuccess('buyer@mdexports.com')}
          >
            Buyer Portal
          </button>
          <button className="md-pill pill-sage" type="button" onClick={() => onLoginSuccess && onLoginSuccess("seller@mdexports.com", "Seller")}>Seller Portal</button>
          <button className="md-pill pill-dark" type="button" onClick={() => onLoginSuccess && onLoginSuccess("mdimpexports@gmail.com", "Admin")}>Admin Portal</button>
        </nav>

        <div className="md-nav-actions">
          <button className="md-icon-circle" type="button" title="Account">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20c0-3.8 3.1-7 7-7s7 3.2 7 7" />
            </svg>
          </button>
          <a
            href="https://wa.me/919952455610"
            target="_blank"
            rel="noreferrer"
            className="md-pill pill-dark"
          >
            Say Hello &#8599;
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="md-main">
        {/* Left Column */}
        <section>
          <p className="md-eyebrow">Your Trade. Your Partnership.</p>
          <h1 className="md-hero-title">A Little More Global.</h1>
          <p className="md-hero-subtitle">
            Welcome to your MD EXPORTS &amp; IMPORTS account.
            <br />
            A home for your global trade and partnerships.
          </p>
          <div className="md-company-meta">
            <strong>Mathan Duraisamy</strong> &mdash; Managing Director
            <br />
            Coimbatore & Erode, Tamil Nadu, India
            <br />
            +91 9952455610 &bull; mdimpexports@gmail.com
          </div>
        </section>

        {/* Right Column (Auth Card) */}
        <section className="md-auth-card">
          <div className="md-tabs">
            <button
              className={`md-tab-btn ${!isSignUp ? 'active' : ''}`}
              type="button"
              onClick={() => switchTab('signin')}
            >
              Sign in
            </button>
            <button
              className={`md-tab-btn ${isSignUp ? 'active' : ''}`}
              type="button"
              onClick={() => switchTab('signup')}
            >
              Create an account
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {isSignUp && (
              <>
                <div className="md-row-2">
                  <div className="md-form-group">
                    <label htmlFor="fullName">Full name</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="md-form-group">
                    <label htmlFor="role">Portal role</label>
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                    >
                      <option value="Buyer">Buyer</option>
                      <option value="Seller">Seller</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </div>
                </div>

                <div className="md-row-2">
                  <div className="md-form-group">
                    <label htmlFor="companyName">Company name</label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="md-form-group">
                    <label htmlFor="iecCode">IEC Code (10 digits) *</label>
                    <input
                      id="iecCode"
                      name="iecCode"
                      type="text"
                      maxLength={10}
                      required={formData.role !== 'Admin'}
                      style={{ textTransform: 'uppercase' }}
                      value={formData.iecCode}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </>
            )}

            <div className="md-form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="md-form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <button className="md-submit-btn" type="submit">
              <span>{isSignUp ? 'Create Account' : 'Welcome Back'}</span>
              <span>&#8594;</span>
            </button>

            {status.message && (
              <div className={`md-status-msg ${status.type}`}>
                {status.message}
              </div>
            )}
          </form>

          <button className="md-forgot-link" type="button" onClick={showForgotMessage}>
            Forgot your password?
          </button>

          <p className="md-card-footer">
            Creating an account is free. You&rsquo;ll need one to source spices, textiles, fruits, dry fruits &amp; manage MD EXPORTS &amp; IMPORTS orders.
          </p>
        </section>
      </main>
    </div>
  );
}









