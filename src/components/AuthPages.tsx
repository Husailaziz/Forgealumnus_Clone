import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  Sparkles,
  User,
  UserPlus,
} from 'lucide-react';
import { COLLEGES_LIST, REGISTER_TESTIMONIALS } from '../data/mockData';
import { AuthRoute, MembershipTier, StudentProfile } from '../types';
import { ForgeLogo } from './ForgeLogo';

interface AuthPagesProps {
  route: AuthRoute;
  onNavigateRoute: (route: AuthRoute) => void;
  onGoHome: () => void;
  onLogin: (identifier: string, password: string) => { ok: boolean; error?: string };
  onDemoLogin: () => void;
  onRegister: (payload: {
    firstName: string;
    lastName: string;
    phone: string;
    college: string;
    email: string;
    password: string;
    plan: MembershipTier;
    referredBy: string;
  }) => StudentProfile;
}

export const AuthPages: React.FC<AuthPagesProps> = ({
  route,
  onNavigateRoute,
  onGoHome,
  onLogin,
  onDemoLogin,
  onRegister,
}) => {
  const [identifier, setIdentifier] = useState('aarav.reddy@forgealumnus.edu');
  const [password, setPassword] = useState('Forge@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState('');

  // Forgot password state
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  // Register state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [collegeSearch, setCollegeSearch] = useState('');
  const [college, setCollege] = useState(COLLEGES_LIST[0]);
  const [otherCollege, setOtherCollege] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [emailVerified, setEmailVerified] = useState(false);
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [plan, setPlan] = useState<MembershipTier>('Standard');
  const [referredBy, setReferredBy] = useState('College');
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [regError, setRegError] = useState('');

  // Carousel index for register left panel
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  useEffect(() => {
    if (route !== 'register') return;
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % REGISTER_TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [route]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!identifier.trim() || !password.trim()) {
      setLoginError('Please enter your Email ID / Membership ID and Password.');
      return;
    }
    const res = onLogin(identifier.trim(), password);
    if (!res.ok && res.error) {
      setLoginError(res.error);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    if (!firstName.trim() || !lastName.trim()) {
      setRegError('Please enter your first and last name.');
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      setRegError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!regEmail.includes('@')) {
      setRegError('Please enter a valid email address.');
      return;
    }
    if (regPassword.length < 6) {
      setRegError('Password must be at least 6 characters.');
      return;
    }
    if (!acceptedTerms) {
      setRegError('You must agree to the Forge Alumnus Terms of Use.');
      return;
    }

    const finalCollege = college === 'Other' ? otherCollege.trim() || 'Partner University' : college;
    onRegister({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone,
      college: finalCollege,
      email: regEmail.trim(),
      password: regPassword,
      plan,
      referredBy,
    });
  };

  const filteredColleges = COLLEGES_LIST.filter((c) =>
    c.toLowerCase().includes(collegeSearch.toLowerCase())
  );

  if (route === 'register') {
    const activeTestimonial = REGISTER_TESTIMONIALS[testimonialIdx];
    return (
      <div className="container-fluid p-0 min-vh-100">
        <div className="row g-0 min-vh-100">
          {/* Left Panel matching Forge Alumnus auth-full-bg */}
          <div className="col-xl-7 d-none d-xl-flex">
            <div className="auth-full-bg w-100 p-5">
              <div className="d-flex align-items-center justify-content-between">
                <ForgeLogo variant="wordmark-light" height={38} />
                <span className="bg-member">
                  <Sparkles size={14} /> Career Discovery Platform
                </span>
              </div>

              <div className="my-auto py-4">
                <div className="row justify-content-center">
                  <div className="col-lg-9 text-center">
                    <h3 className="mb-4 fw-semibold text-white">
                      <span className="text-secondary fw-bold">17.0k</span>+ Registered Students
                    </h3>

                    <div className="p-4 rounded-4" style={{ background: 'rgba(255,255,255,0.07)' }}>
                      <div className="auth-testimonial-avatar mb-3">
                        {activeTestimonial.initials}
                      </div>
                      <p className="fs-6 lh-lg mb-4 text-white-50">
                        “{activeTestimonial.quote}”
                      </p>
                      <h5 className="fs-6 text-secondary mb-1">{activeTestimonial.title}</h5>
                      <p className="small text-white mb-0">- {activeTestimonial.author}</p>
                    </div>

                    <div className="d-flex justify-content-center gap-2 mt-4">
                      {REGISTER_TESTIMONIALS.map((t, i) => (
                        <button
                          key={t.author}
                          type="button"
                          onClick={() => setTestimonialIdx(i)}
                          aria-label={`Testimonial ${i + 1}`}
                          className="border-0 rounded-pill p-0"
                          style={{
                            width: i === testimonialIdx ? 26 : 10,
                            height: 10,
                            background: i === testimonialIdx ? '#ffd701' : 'rgba(255,255,255,0.3)',
                            transition: 'all 0.25s ease',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-between small text-white-50">
                <span>80+ Career Resources · 200+ Events</span>
                <span>Forge Alumnus Services Pvt. Ltd</span>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="col-xl-5 bg-white d-flex flex-column justify-content-between p-4 p-md-5">
            <div>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <ForgeLogo variant="wordmark-dark" height={36} />
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => onNavigateRoute('login')}
                >
                  Sign In
                </button>
              </div>

              <h4 className="text-primary fw-semibold mb-1">Register account</h4>
              <p className="text-muted mb-4">Get your free Forge Alumnus account now.</p>

              {regError && (
                <div className="alert alert-danger py-2 small" role="alert">
                  {regError}
                </div>
              )}

              <form onSubmit={handleRegisterSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <div className="input-group">
                      <span className="input-group-text">
                        <User size={16} />
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="input-group">
                      <span className="input-group-text">
                        <User size={16} />
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Last Name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="input-group">
                      <span className="input-group-text">
                        <Phone size={16} />
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter 10-digit Phone Number"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-12">
                    <label className="form-label small fw-medium mb-1">
                      College / University
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm mb-2"
                      placeholder="Search College..."
                      value={collegeSearch}
                      onChange={(e) => setCollegeSearch(e.target.value)}
                    />
                    <select
                      className="form-select"
                      value={college}
                      onChange={(e) => setCollege(e.target.value)}
                    >
                      {filteredColleges.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    {college === 'Other' && (
                      <input
                        type="text"
                        className="form-control mt-2"
                        placeholder="Enter College Name"
                        value={otherCollege}
                        onChange={(e) => setOtherCollege(e.target.value)}
                      />
                    )}
                  </div>

                  <div className="col-sm-6">
                    <div className="input-group">
                      <span className="input-group-text">@</span>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Enter Your Email Address"
                        value={regEmail}
                        onChange={(e) => {
                          setRegEmail(e.target.value);
                          setEmailVerified(false);
                        }}
                        required
                      />
                    </div>
                    <div className="mt-2 d-flex align-items-center gap-2 flex-wrap">
                      {!emailVerified ? (
                        <button
                          type="button"
                          className="btn btn-sm btn-primary"
                          onClick={() => {
                            if (regEmail.includes('@')) setEmailOtpSent(true);
                          }}
                        >
                          {emailOtpSent ? 'Resend Code' : 'Verify Email'}
                        </button>
                      ) : (
                        <span className="badge bg-success-subtle text-success d-inline-flex align-items-center gap-1">
                          <CheckCircle2 size={13} /> Verified
                        </span>
                      )}
                      {emailOtpSent && !emailVerified && (
                        <div className="input-group input-group-sm mt-1">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Code (e.g. 1234)"
                            value={otpInput}
                            onChange={(e) => setOtpInput(e.target.value)}
                          />
                          <button
                            type="button"
                            className="btn btn-success"
                            onClick={() => {
                              if (otpInput.trim().length >= 4) setEmailVerified(true);
                            }}
                          >
                            Verify
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="input-group">
                      <input
                        type={showRegPassword ? 'text' : 'password'}
                        className="form-control"
                        placeholder="Set password"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className="btn btn-light border"
                        onClick={() => setShowRegPassword(!showRegPassword)}
                      >
                        {showRegPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <label className="form-label small fw-medium mb-1">Membership Plan</label>
                    <select
                      className="form-select"
                      value={plan}
                      onChange={(e) => setPlan(e.target.value as MembershipTier)}
                    >
                      <option value="Basic">Basic (Free)</option>
                      <option value="Standard">Standard (INR 2,999/yr)</option>
                      <option value="Professional">Professional (INR 4,999/yr)</option>
                    </select>
                  </div>

                  <div className="col-sm-6">
                    <label className="form-label small fw-medium mb-1">Referred By</label>
                    <select
                      className="form-select"
                      value={referredBy}
                      onChange={(e) => setReferredBy(e.target.value)}
                    >
                      <option value="College">College</option>
                      <option value="Shristi Gupta">Shristi Gupta</option>
                      <option value="Shashank Thanuku">Shashank Thanuku</option>
                      <option value="Forge Team">Forge Team</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-check mt-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="termsCheck"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                  />
                  <label className="form-check-label small" htmlFor="termsCheck">
                    By registering you agree to the Forge Alumnus{' '}
                    <span className="text-primary fw-medium">Terms of Use</span>
                  </label>
                </div>

                <div className="mt-4 d-grid">
                  <button className="btn btn-primary py-2 fw-medium" type="submit">
                    Register
                  </button>
                </div>
              </form>

              <div className="mt-3 text-center small">
                Already have an account?{' '}
                <button
                  type="button"
                  className="btn btn-link p-0 text-primary fw-medium small"
                  onClick={() => onNavigateRoute('login')}
                >
                  Login
                </button>
              </div>
            </div>

            <div className="mt-4 text-center small text-muted">
              Copyright Forge Alumnus Services Pvt. Ltd © 2021-2026. All Rights Reserved.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="account-pages py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6 col-xl-5">
            <div className="card auth-card overflow-hidden">
              {/* Top Banner matching Forge Alumnus Student Login */}
              <div className="bg-primary-subtle">
                <div className="row align-items-center">
                  <div className="col-7">
                    <div className="text-primary p-4">
                      <h5 className="text-primary fw-semibold mb-1">
                        {route === 'forgot-password' ? 'Reset Password' : 'Welcome Back !'}
                      </h5>
                      <p className="mb-0 small">
                        {route === 'forgot-password'
                          ? 'Re-claim your Forge Alumnus student access.'
                          : 'Sign in to continue to Forge Alumnus.'}
                      </p>
                    </div>
                  </div>
                  <div className="col-5 align-self-end text-end pe-3 pt-2">
                    {/* Clean geometric student-portal illustration matching profile-img.png */}
                    <svg
                      viewBox="0 0 180 115"
                      className="img-fluid"
                      style={{ maxHeight: 96 }}
                      aria-hidden="true"
                    >
                      <rect x="28" y="22" width="124" height="78" rx="8" fill="#023363" opacity="0.12" />
                      <rect x="44" y="14" width="94" height="68" rx="8" fill="#ffffff" />
                      <rect x="54" y="24" width="44" height="7" rx="3.5" fill="#023363" />
                      <rect x="54" y="37" width="74" height="5" rx="2.5" fill="#cbd5e1" />
                      <rect x="54" y="47" width="58" height="5" rx="2.5" fill="#cbd5e1" />
                      <rect x="54" y="59" width="32" height="12" rx="4" fill="#ffd701" />
                      <circle cx="132" cy="70" r="18" fill="#023363" />
                      <path
                        d="M124 70l5 5 11-11"
                        stroke="#ffd701"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="card-body pt-0 px-4 pb-4">
                <div className="auth-logo-badge">
                  <ForgeLogo variant="key" height={44} />
                </div>

                {route === 'forgot-password' ? (
                  <div>
                    {resetSent ? (
                      <div className="alert alert-success small">
                        Password reset instructions sent to <strong>{resetEmail}</strong>.
                      </div>
                    ) : null}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (resetEmail.trim()) setResetSent(true);
                      }}
                    >
                      <div className="mb-3">
                        <label className="form-label">Email ID / Membership ID</label>
                        <div className="input-group">
                          <span className="input-group-text">
                            <Mail size={16} />
                          </span>
                          <input
                            type="email"
                            className="form-control"
                            placeholder="Enter registered email"
                            value={resetEmail}
                            onChange={(e) => setResetEmail(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="d-grid gap-2">
                        <button type="submit" className="btn btn-primary">
                          Send Reset Link
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => {
                            setResetSent(false);
                            onNavigateRoute('login');
                          }}
                        >
                          Back to Sign In
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="p-1">
                    {loginError && (
                      <div className="alert alert-danger py-2 small" role="alert">
                        {loginError}
                      </div>
                    )}

                    <form onSubmit={handleLoginSubmit}>
                      <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                          Enter your Email ID/Membership ID
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="email"
                          placeholder="Enter username"
                          value={identifier}
                          onChange={(e) => setIdentifier(e.target.value)}
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Password</label>
                        <div className="input-group">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            className="form-control"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                          />
                          <button
                            className="btn btn-light border"
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label="Toggle password visibility"
                          >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>

                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id="remember-check"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                          />
                          <label className="form-check-label" htmlFor="remember-check">
                            Remember me
                          </label>
                        </div>
                        <button
                          type="button"
                          className="btn btn-link p-0 text-muted small d-inline-flex align-items-center gap-1"
                          onClick={() => onNavigateRoute('register')}
                        >
                          <UserPlus size={14} /> Sign Up
                        </button>
                      </div>

                      <div className="d-grid gap-2">
                        <button className="btn btn-primary py-2 fw-medium" type="submit">
                          Log In
                        </button>
                        <button
                          type="button"
                          className="btn btn-gold py-2 d-flex align-items-center justify-content-center gap-2"
                          onClick={onDemoLogin}
                        >
                          <Sparkles size={15} /> Instant Demo Student Dashboard
                        </button>
                      </div>

                      <div className="mt-4 text-center">
                        <h6 className="font-size-14 mb-3">Follow us on</h6>
                        <ul className="list-inline mb-0">
                          <li className="list-inline-item">
                            <a
                              href="https://www.facebook.com/forgealumnus?mibextid=ZbWKwL"
                              target="_blank"
                              rel="noreferrer"
                              className="social-list-item bg-primary text-white"
                              aria-label="Facebook"
                            >
                              f
                            </a>
                          </li>
                          <li className="list-inline-item">
                            <a
                              href="https://www.linkedin.com/company/forge-alumnus/"
                              target="_blank"
                              rel="noreferrer"
                              className="social-list-item bg-info text-white"
                              aria-label="LinkedIn"
                            >
                              in
                            </a>
                          </li>
                          <li className="list-inline-item">
                            <a
                              href="https://instagram.com/forgealumnus?igshid=ZDc4ODBmNjlmNQ=="
                              target="_blank"
                              rel="noreferrer"
                              className="social-list-item bg-danger text-white"
                              aria-label="Instagram"
                            >
                              ig
                            </a>
                          </li>
                        </ul>
                      </div>

                      <div className="mt-4 text-center">
                        <button
                          type="button"
                          className="btn btn-link p-0 text-muted small d-inline-flex align-items-center gap-1"
                          onClick={() => onNavigateRoute('forgot-password')}
                        >
                          <Lock size={13} /> Forgot your password?
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 text-center small">
              <p className="mb-1">
                Don&apos;t have an account ?{' '}
                <button
                  type="button"
                  className="btn btn-link p-0 fw-semibold text-primary small"
                  onClick={() => onNavigateRoute('register')}
                >
                  Signup now
                </button>
              </p>
              <p className="text-muted mb-2">
                Copyright Forge Alumnus Services Pvt. Ltd © 2021-2026. All Rights Reserved.
              </p>
              <button
                type="button"
                className="btn btn-link p-0 text-primary small fw-medium"
                onClick={onGoHome}
              >
                ← Back to Forge Alumnus Main Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
