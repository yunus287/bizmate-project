import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// At the top of RegisterForm.jsx:

// States list same as before!
const states = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

const RegisterForm = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    profilePic: null,
    name: '',
    company: '',
    landmark: '',
    address: '',
    country: 'India',
    state: '',
    city: '',
    pincode: '',
    pan: '',
    gstin: '',
    aadhar: '',
    email: '',
    mobile: '',
    password: '',
    identityProof: null,
    userType: 'Customer',
    referralMobile: '',
    captcha: '',
    agree: false
  });
  const [captchaValue, setCaptchaValue] = useState('9164');
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/home');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, value, files, type, checked } = e.target;
    setError('');
    setSuccess('');
    if (type === "file") {
      setFormData(prev => ({ ...prev, [name]: files[0] }));
    } else if (type === "checkbox") {
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const validateForm = () => {
    if (!formData.name.trim() || formData.name.length < 2) return setError('Name required.'), false;
    if (!formData.address.trim()) return setError('Address required'), false;
    if (!formData.state) return setError('State required'), false;
    if (!formData.city.trim() || formData.city.length < 2) return setError('City required.'), false;
    if (!formData.pincode.trim()) return setError('Pincode required.'), false;
    if (!formData.mobile.trim() || !/^[6-9]\d{9}$/.test(formData.mobile)) return setError('Valid Indian mobile required.'), false;
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return setError('Valid email required.'), false;
    if (!formData.password.trim() || formData.password.length < 6) return setError('Password min 6 chars.'), false;
    if (formData.captcha !== captchaValue) return setError('Captcha mismatch.'), false;
    if (!formData.agree) return setError('You must agree to T&C'), false;
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!validateForm()) return;
    setLoading(true);
    try {
      const result = await register(formData);
      if (result.success) {
        setSuccess('Registration successful! Redirecting to login...');
        setTimeout(() => {
          navigate('/login'); // REDIRECT TO LOGIN HERE
        }, 1500);
      } else {
        setError(result.error || "Registration failed!");
      }
    } catch {
      setError('Unexpected error!');
    }
    setLoading(false);
  };

  const refreshCaptcha = () => {
    setCaptchaValue(Math.floor(1000 + Math.random() * 9000).toString());
  };

  return (
    <div className="register-container">
      <h1>CREATE AN ACCOUNT</h1>
      <form onSubmit={handleSubmit}>
        <div className="register-form-row">
          {/* Left */}
          <div>
            <div className="form-group">
              <label className="form-label required">Name</label>
              <input className="form-input" type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Company Name</label>
              <input className="form-input" type="text" name="company" value={formData.company} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Landmark</label>
              <input className="form-input" type="text" name="landmark" value={formData.landmark} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label required">State</label>
              <select className="form-select" name="state" value={formData.state} onChange={handleChange} required>
                <option value="">Select State</option>
                {states.map(s => (<option key={s} value={s}>{s}</option>))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label required">Pincode</label>
              <input className="form-input" type="text" name="pincode" value={formData.pincode} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">PAN No</label>
              <input className="form-input" type="text" name="pan" value={formData.pan} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label required">Email Address</label>
              <input className="form-input" type="email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" required />
            </div>
            <div className="form-group">
              <label className="form-label required">User Type</label>
              <select className="form-select" name="userType" value={formData.userType} onChange={handleChange}>
                <option value="Customer">Customer</option>
                <option value="Seller">Seller</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label required terms-label">
                <input type="checkbox" name="agree" checked={formData.agree} onChange={handleChange} /> I agree to the Terms & Conditions
              </label>
            </div>
          </div>
          {/* Right */}
          <div>
            <div className="form-group">
              <label className="form-label required">Address</label>
              <input className="form-input" type="text" name="address" value={formData.address} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label required">Country</label>
              <select className="form-select" name="country" value={formData.country} onChange={handleChange} required>
                <option value="India">India</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label required">City</label>
              <input className="form-input" type="text" name="city" value={formData.city} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">GSTIN</label>
              <input className="form-input" type="text" name="gstin" value={formData.gstin} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Aadhar No</label>
              <input className="form-input" type="text" name="aadhar" value={formData.aadhar} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Referral Mobile Number</label>
              <input className="form-input" type="text" name="referralMobile" value={formData.referralMobile} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label required">Mobile Number</label>
              <input className="form-input" type="text" name="mobile" value={formData.mobile} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label required">Password</label>
              <input className="form-input" type="password" name="password" value={formData.password} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label required">Captcha</label>
              <div className="captcha-row">
                <input className="form-input" type="text" name="captcha" value={formData.captcha} onChange={handleChange} maxLength={4} required style={{maxWidth: "110px"}} />
                <span className="captcha-box">{captchaValue}</span>
                <button type="button" className="captcha-refresh" onClick={refreshCaptcha}>Refresh</button>
              </div>
            </div>
          </div>
        </div>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        <button type="submit" className={`btn-primary ${loading ? "btn-loading": ""}`} disabled={loading}>
          {loading ? "CREATING ACCOUNT..." : "SIGN UP"}
        </button>
        <div className="auth-link" style={{textAlign:"center"}}>
          Already have an account? <Link to="/login">Sign In</Link>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
