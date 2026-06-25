import React, { useState } from 'react';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

export default function SignUpCard({ setView }) {
  const [formData, setFormData] = useState({
    clinicName: '',
    patientCount: '',
    address: '',
    postalCode: '',
    city: '',
    phone: '',
    email: '',
    password: '',
    homepage: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.clinicName.trim()) tempErrors.clinicName = 'Required';
    if (!formData.patientCount.trim()) tempErrors.patientCount = 'Required';
    if (!formData.address.trim()) tempErrors.address = 'Address is required';
    if (!formData.postalCode.trim()) tempErrors.postalCode = 'Required';
    if (!formData.city.trim()) tempErrors.city = 'Required';
    if (!formData.phone.trim()) tempErrors.phone = 'Phone number is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Enter a valid email';
    }

    if (!formData.password) {
      tempErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      tempErrors.password = 'Must be at least 6 characters';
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
    <div className="signup-card-container">
      <div className="signup-card">
        {submitSuccess ? (
          <div className="success-state">
            <div className="success-icon-wrapper">
              <svg className="success-check-icon" viewBox="0 0 52 52">
                <circle cx="26" cy="26" r="25" fill="none" />
                <path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
              </svg>
            </div>
            <h3 className="success-title">Account Created!</h3>
            <p className="success-message">Your clinic account has been set up successfully. Welcome to Gnizzel.</p>
            <button className="reset-btn" onClick={() => setView('signin')}>
              Go to Sign In
            </button>
          </div>
        ) : (
          <>
            <div className="card-header">
              <h2 className="signup-heading">Signup</h2>
            </div>

            <form onSubmit={handleSubmit} className="signup-form" noValidate>
              <div className="form-row double-col">
                <div className="form-group">
                  <div className={`input-container ${errors.clinicName ? 'input-error' : ''}`}>
                    <input
                      type="text"
                      name="clinicName"
                      value={formData.clinicName}
                      onChange={handleChange}
                      placeholder="Clinic name"
                      className="form-input"
                      disabled={isSubmitting}
                    />
                  </div>
                  {errors.clinicName && <p className="error-message-text">{errors.clinicName}</p>}
                </div>

                <div className="form-group">
                  <div className={`input-container ${errors.patientCount ? 'input-error' : ''}`}>
                    <input
                      type="number"
                      name="patientCount"
                      value={formData.patientCount}
                      onChange={handleChange}
                      placeholder="No of patients"
                      className="form-input"
                      disabled={isSubmitting}
                    />
                  </div>
                  {errors.patientCount && <p className="error-message-text">{errors.patientCount}</p>}
                </div>
              </div>

              <div className="form-group">
                <div className={`input-container ${errors.address ? 'input-error' : ''}`}>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter Your address"
                    className="form-input"
                    disabled={isSubmitting}
                  />
                </div>
                {errors.address && <p className="error-message-text">{errors.address}</p>}
              </div>

              <div className="form-row double-col">
                <div className="form-group">
                  <div className={`input-container ${errors.postalCode ? 'input-error' : ''}`}>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleChange}
                      placeholder="postal code"
                      className="form-input"
                      disabled={isSubmitting}
                    />
                  </div>
                  {errors.postalCode && <p className="error-message-text">{errors.postalCode}</p>}
                </div>

                <div className="form-group">
                  <div className={`input-container ${errors.city ? 'input-error' : ''}`}>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="City"
                      className="form-input"
                      disabled={isSubmitting}
                    />
                  </div>
                  {errors.city && <p className="error-message-text">{errors.city}</p>}
                </div>
              </div>

              <div className="form-group">
                <div className={`input-container ${errors.phone ? 'input-error' : ''}`}>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone number"
                    className="form-input"
                    disabled={isSubmitting}
                  />
                </div>
                {errors.phone && <p className="error-message-text">{errors.phone}</p>}
              </div>

              <div className="form-group">
                <div className={`input-container ${errors.email ? 'input-error' : ''}`}>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email"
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
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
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

              <div className="form-group">
                <div className="input-container">
                  <input
                    type="url"
                    name="homepage"
                    value={formData.homepage}
                    onChange={handleChange}
                    placeholder="Enter homepage link here (optional)"
                    className="form-input"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <button type="submit" className="signin-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="submit-loading">
                    <Loader2 className="spinner" size={18} />
                    SIGNING IN...
                  </span>
                ) : (
                  'SIGN UP'
                )}
              </button>
            </form>

            <div className="card-footer">
              <span className="footer-text">
                Already have an Account ?{' '}
                <a
                  href="#signin"
                  className="contact-link"
                  onClick={(e) => {
                    e.preventDefault();
                    setView('signin');
                  }}
                >
                  Sign In
                </a>
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}