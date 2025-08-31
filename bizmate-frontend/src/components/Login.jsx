import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    loginId: '',
    password: ''
  });

  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/home');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.loginId.trim()) {
      setError('Please enter your mobile number or email');
      return;
    }

    if (!formData.password.trim()) {
      setError('Please enter your password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await login(formData);
      if (!result.success) {
        setError(result.error || 'Login failed. Please check your credentials.');
      }
      // If success, navigation is handled by useEffect
    } catch {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleGoogleLogin = () => {
    setError('Google login is not implemented yet');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">WELCOME BACK</h1>
          <p className="auth-subtitle">If you have an account with us, please log in.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="form-group">
            <label className="form-label required">Login ID / Mobile Number</label>
            <input
              type="text"
              name="loginId"
              value={formData.loginId}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Mobile Number or Email"
              required
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label className="form-label required">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter Password"
              required
              autoComplete="current-password"
            />
            <div className="helper-text">* Required Fields</div>
          </div>

          <button
            type="submit"
            className={`btn-primary ${loading ? 'btn-loading' : ''}`}
            disabled={loading}
          >
            {loading ? 'LOGGING IN...' : 'LOGIN'}
          </button>
        </form>

        <div className="forgot-password">
          <a href="/forgot-password">Forgot password?</a>
        </div>

        <div className="divider"></div>

        <button
          type="button"
          className="btn-secondary"
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          Login With Google
        </button>

        <div className="auth-footer">
          <div className="auth-link">
            Don't have an account? <Link to="/register">SIGN UP</Link>
          </div>
        </div>

        <div className="newsletter-section">
          <h3 className="newsletter-title">BE IN TOUCH WITH US:</h3>
          <div className="newsletter-form">
            <input
              type="email"
              className="newsletter-input"
              placeholder="Enter your e-mail"
            />
            <button type="button" className="newsletter-btn">
              JOIN US
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
