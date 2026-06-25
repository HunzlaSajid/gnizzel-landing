import React, { useState } from 'react';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

export default function SignInCard() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!email) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1500);
  };

  return (
    <div className="signin-card-container">
      <div className="signin-card">
        {submitSuccess ? (
          <div className="success-state">
            <div className="success-icon-wrapper">
              <svg className="success-check-icon" viewBox="0 0 52 52">
                <circle cx="26" cy="26" r="25" fill="none" />
                <path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
              </svg>
            </div>
            <h3 className="success-title">Successfully Signed In!</h3>
            <p className="success-message">Welcome back to your Gnizzel account. Redirecting you to your dashboard...</p>
            <button className="reset-btn" onClick={() => setSubmitSuccess(false)}>
              Sign in with another account
            </button>
          </div>
        ) : (
          <>
            <div className="card-header">
              <p className="welcome-text">
                Welcome to <span className="welcome-brand">Gnizzel</span>
              </p>
              <h2 className="signin-heading">Sign In</h2>
            </div>

            <form onSubmit={handleSubmit} className="signin-form" noValidate>
              <div className="form-group">
                <div className={`input-container ${errors.email ? 'input-error' : ''}`}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    placeholder="Enter email address"
                    className="form-input"
                    disabled={isSubmitting}
                  />
                </div>
                {errors.email && <p className="error-message-text">{errors.email}</p>}
              </div>

              <div className="form-group">
                <div className={`input-container ${errors.password ? 'input-error' : ''}`}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({ ...errors, password: '' });
                    }}
                    placeholder="Enter password"
                    className="form-input password-input"
                    disabled={isSubmitting}
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex="-1"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p className="error-message-text">{errors.password}</p>}
              </div>

              <div className="forgot-password-wrapper">
                <a href="#forgot" className="forgot-password-link" onClick={(e) => { e.preventDefault(); alert('Reset link simulated.'); }}>
                  Forgot Password?
                </a>
              </div>

              <button type="submit" className="signin-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="submit-loading">
                    <Loader2 className="spinner" size={18} />
                    SIGNING IN...
                  </span>
                ) : (
                  'SIGN IN'
                )}
              </button>
            </form>

            <div className="card-footer">
              <span className="footer-text">
                Need Help?{' '}
                <a href="#contact" className="contact-link" onClick={(e) => { e.preventDefault(); alert('Contact simulated.'); }}>
                  Contact Us
                </a>
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}