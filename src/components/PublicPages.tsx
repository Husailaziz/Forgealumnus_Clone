import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Eye,
  EyeOff,
  HelpCircle,
  LayoutDashboard,
  Mail,
  MapPin,
  Menu,
  Phone,
  Smartphone,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  DISCOVERY_PROJECTS,
  DISCOVERY_SERVICES,
  HOME_FAQS,
  HOME_FEATURES,
  HOME_INITIATIVES,
  HOME_TESTIMONIALS,
  PARTNER_BRANDS,
  TEAM_MEMBERS,
  UNIVERSITY_PILLARS,
  UNIVERSITY_SERVICES,
} from '../data/publicSiteData';
import { MEMBERSHIP_PLANS } from '../data/mockData';
import { ForgeLogo } from './ForgeLogo';

export type PublicRoute =
  | 'home'
  | 'career-discovery'
  | 'university-center'
  | 'corporate-login'
  | 'contact';

interface PublicPagesProps {
  route: PublicRoute;
  isAuthenticated: boolean;
  onNavigatePublic: (route: PublicRoute) => void;
  onGoStudentPortal: (mode?: 'login' | 'register' | 'dashboard') => void;
}

export const PublicPages: React.FC<PublicPagesProps> = ({
  route,
  isAuthenticated,
  onNavigatePublic,
  onGoStudentPortal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeInitiative, setActiveInitiative] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [showAllUniServices, setShowAllUniServices] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  // Corporate login state
  const [corpEmail, setCorpEmail] = useState('');
  const [corpPassword, setCorpPassword] = useState('');
  const [showCorpPass, setShowCorpPass] = useState(false);
  const [corpMsg, setCorpMsg] = useState('');

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    message: '',
  });
  const [contactSent, setContactSent] = useState(false);

  const navLinkClass = (target: PublicRoute) =>
    `btn btn-link text-decoration-none fw-bold px-2 ${
      route === target ? 'text-primary underline-fade' : 'text-dark'
    }`;

  if (route === 'corporate-login') {
    return (
      <div className="min-vh-100 bg-white d-flex flex-column justify-content-between">
        <div className="p-3 p-md-4 d-flex justify-content-between align-items-center container">
          <button
            type="button"
            className="btn btn-link p-0 text-decoration-none"
            onClick={() => onNavigatePublic('home')}
          >
            <ForgeLogo variant="wordmark-dark" height={38} />
          </button>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => onNavigatePublic('home')}
          >
            Back To Home
          </button>
        </div>

        <div className="container my-auto py-4">
          <div className="mx-auto text-center" style={{ maxWidth: 400 }}>
            <div className="mb-3 d-inline-flex justify-content-center">
              <ForgeLogo variant="key" height={64} />
            </div>
            <h2 className="fw-bold mb-1">Sign in</h2>
            <p className="text-muted small mb-4">Forge Alumnus | Corporate Partner Portal</p>

            {corpMsg && <div className="alert alert-info py-2 small">{corpMsg}</div>}

            <form
              className="vstack gap-3 text-start"
              onSubmit={(e) => {
                e.preventDefault();
                setCorpMsg(
                  'Corporate portal sign-in is configured for registered hiring partners. Use Contact Us to onboard your organization.'
                );
              }}
            >
              <input
                type="email"
                className="form-control form-control-lg fs-6"
                placeholder="Your email"
                value={corpEmail}
                onChange={(e) => setCorpEmail(e.target.value)}
                required
              />
              <div className="input-group">
                <input
                  type={showCorpPass ? 'text' : 'password'}
                  className="form-control form-control-lg fs-6"
                  placeholder="Password"
                  value={corpPassword}
                  onChange={(e) => setCorpPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn btn-light border"
                  onClick={() => setShowCorpPass(!showCorpPass)}
                >
                  {showCorpPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              <div className="d-flex justify-content-between align-items-center small">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="corpRemember" />
                  <label className="form-check-label" htmlFor="corpRemember">
                    Remember me?
                  </label>
                </div>
                <button
                  type="button"
                  className="btn btn-link p-0 small text-primary"
                  onClick={() =>
                    setCorpMsg('Please contact support@forgealumnus.com to reset corporate access.')
                  }
                >
                  Forgot password
                </button>
              </div>

              <button type="submit" className="btn btn-primary py-2 fw-semibold">
                Log in
              </button>
            </form>

            <p className="mt-4 small text-muted">
              Have no account yet?{' '}
              <button
                type="button"
                className="btn btn-link p-0 small fw-semibold text-primary"
                onClick={() => onNavigatePublic('contact')}
              >
                Contact Us
              </button>
            </p>
          </div>
        </div>

        <div className="text-center py-3 small text-muted border-top">
          © 2026 Forge Alumnus Services Pvt. Ltd. All Rights Reserved.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white text-dark min-vh-100 d-flex flex-column">
      {/* Main Menu Sticky Header matching forgealumnus.com */}
      <header className="sticky-top bg-white border-bottom shadow-sm">
        <div className="container py-3">
          <div className="d-flex align-items-center justify-content-between">
            <button
              type="button"
              className="btn btn-link p-0 text-decoration-none"
              onClick={() => onNavigatePublic('home')}
            >
              <ForgeLogo variant="wordmark-dark" height={38} />
            </button>

            <nav className="d-none lg:d-flex d-lg-flex align-items-center gap-3">
              <button
                type="button"
                className={navLinkClass('career-discovery')}
                onClick={() => onNavigatePublic('career-discovery')}
              >
                Student
              </button>
              <button
                type="button"
                className={navLinkClass('university-center')}
                onClick={() => onNavigatePublic('university-center')}
              >
                University/Institute
              </button>
              <button
                type="button"
                className={navLinkClass('corporate-login')}
                onClick={() => onNavigatePublic('corporate-login')}
              >
                Corporate
              </button>
            </nav>

            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="btn btn-sm btn-gold d-none d-sm-inline-flex align-items-center gap-1"
                onClick={() =>
                  onGoStudentPortal(isAuthenticated ? 'dashboard' : 'login')
                }
              >
                <LayoutDashboard size={15} />
                {isAuthenticated ? 'Student Dashboard' : 'Student Login'}
              </button>

              <button
                type="button"
                className="btn btn-sm btn-primary d-none d-md-inline-flex align-items-center gap-1"
                onClick={() => onNavigatePublic('contact')}
              >
                <Coffee size={15} /> Let&apos;s meet for coffee
              </button>

              <button
                type="button"
                className="btn btn-sm btn-light border d-lg-none"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="d-lg-none pt-3 mt-3 border-top vstack gap-2">
              <button
                type="button"
                className="btn btn-light text-start fw-semibold"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigatePublic('home');
                }}
              >
                Home
              </button>
              <button
                type="button"
                className="btn btn-light text-start fw-semibold"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigatePublic('career-discovery');
                }}
              >
                Student (Career Discovery)
              </button>
              <button
                type="button"
                className="btn btn-light text-start fw-semibold"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigatePublic('university-center');
                }}
              >
                University / Institute
              </button>
              <button
                type="button"
                className="btn btn-light text-start fw-semibold"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigatePublic('corporate-login');
                }}
              >
                Corporate
              </button>
              <button
                type="button"
                className="btn btn-light text-start fw-semibold"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigatePublic('contact');
                }}
              >
                Let&apos;s meet for coffee
              </button>
              <button
                type="button"
                className="btn btn-gold fw-semibold"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onGoStudentPortal(isAuthenticated ? 'dashboard' : 'login');
                }}
              >
                {isAuthenticated ? 'Open Student Dashboard' : 'Student Portal Login'}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-grow-1">
        {route === 'home' && (
          <>
            {/* Hero */}
            <section className="py-5 py-lg-6">
              <div className="container">
                <div className="mx-auto text-center mb-5" style={{ maxWidth: 760 }}>
                  <h1 className="display-4 fw-bold text-primary mb-3">
                    Empower Connect <br /> Grow.
                  </h1>
                  <p className="fs-5 text-muted mb-4">
                    Unlock your career with access to exclusive events, job listings,
                    internships, and corporate partnerships — empowering institutions and
                    students to connect, grow, and shape the future together.
                  </p>
                  <div className="d-flex justify-content-center flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn btn-primary px-4 py-2"
                      onClick={() =>
                        onGoStudentPortal(isAuthenticated ? 'dashboard' : 'login')
                      }
                    >
                      Explore Student Dashboard
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary px-4 py-2"
                      onClick={() => onNavigatePublic('career-discovery')}
                    >
                      Career Discovery
                    </button>
                  </div>
                </div>

                {/* 7-tile Forge Showcase Mosaic */}
                <div className="row g-3 align-items-center">
                  <div className="col-6 col-md-3">
                    <div
                      className="rounded-4 p-4 text-white text-center mb-3"
                      style={{ background: 'linear-gradient(135deg, #023363, #0d5aa7)' }}
                    >
                      <div className="fw-bold fs-4 text-secondary">Ideathon</div>
                      <div className="small opacity-75">Ideas to Life</div>
                    </div>
                    <div className="rounded-4 p-4 bg-light text-center border">
                      <div className="fw-bold text-primary fs-5">Code-a-thon</div>
                      <div className="small text-muted">Logic & Speed</div>
                    </div>
                  </div>

                  <div className="col-12 col-md-6">
                    <div
                      className="rounded-4 p-5 text-white text-center h-100 d-flex flex-column justify-content-center"
                      style={{
                        background:
                          'linear-gradient(145deg, #023363 0%, #064380 65%, #0c5aa6 100%)',
                        minHeight: 260,
                      }}
                    >
                      <span className="bg-member mx-auto mb-3">Forge Alumnus 2021–2026</span>
                      <h3 className="text-white fw-bold mb-2">
                        17.0k+ Students · 80+ Resources · 200+ Events
                      </h3>
                      <p className="text-white-50 mb-0">
                        Bridging Academia, Industry Leaders, and Emerging Talent
                      </p>
                    </div>
                  </div>

                  <div className="col-6 col-md-3">
                    <div className="rounded-4 p-4 bg-light text-center border mb-3">
                      <div className="fw-bold text-primary fs-5">Workshops</div>
                      <div className="small text-muted">Game Dev & AI Labs</div>
                    </div>
                    <div
                      className="rounded-4 p-4 text-center"
                      style={{ background: '#ffd701', color: '#023363' }}
                    >
                      <div className="fw-bold fs-4">Networking</div>
                      <div className="small fw-medium">Global Mentors</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Scrolling Industry Strip */}
            <section className="py-5 bg-primary text-white">
              <div className="container">
                <div className="row align-items-center g-4">
                  <div className="col-lg-5">
                    <h3 className="h4 text-white fw-semibold mb-0">
                      Engaged with industry leaders and professionals from global companies
                    </h3>
                  </div>
                  <div className="col-lg-7">
                    <div className="row g-3 text-center">
                      {['Shopify', 'Netflix', 'Huawei', 'Lexus'].map((brand) => (
                        <div key={brand} className="col-6 col-sm-3">
                          <div
                            className="py-3 px-2 rounded-3 fw-bold fs-5"
                            style={{ background: 'rgba(255,255,255,0.1)' }}
                          >
                            {brand}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Our Initiatives (01-06 Switcher) */}
            <section className="py-5 py-lg-6">
              <div className="container">
                <span className="badge bg-light text-primary border px-3 py-2 mb-2">
                  Our Initiatives
                </span>
                <h2 className="fw-bold mb-4">
                  Empowering students through innovation and opportunities
                </h2>

                <div className="row g-4 align-items-center">
                  <div className="col-lg-2">
                    <div className="d-flex flex-lg-column gap-2 overflow-auto">
                      {HOME_INITIATIVES.map((init, idx) => (
                        <button
                          key={init.num}
                          type="button"
                          className={`btn fw-bold ${
                            activeInitiative === idx ? 'btn-primary' : 'btn-light border text-primary'
                          }`}
                          onClick={() => setActiveInitiative(idx)}
                        >
                          {init.num}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="col-lg-10">
                    <div className="row g-4 align-items-center">
                      <div className="col-md-5">
                        <div
                          className="rounded-4 p-5 text-white d-flex flex-column justify-content-end"
                          style={{
                            background: HOME_INITIATIVES[activeInitiative].accent,
                            minHeight: 280,
                          }}
                        >
                          <span className="bg-member mb-2 align-self-start">
                            Initiative {HOME_INITIATIVES[activeInitiative].num}
                          </span>
                          <h3 className="text-white fw-bold mb-0">
                            {HOME_INITIATIVES[activeInitiative].title}
                          </h3>
                        </div>
                      </div>
                      <div className="col-md-7">
                        <h3 className="fw-bold text-primary mb-3">
                          {HOME_INITIATIVES[activeInitiative].title}
                        </h3>
                        {HOME_INITIATIVES[activeInitiative].paragraphs.map((p) => (
                          <p key={p} className="fs-6 text-muted lh-lg">
                            {p}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Features & Benefits */}
            <section className="py-5 bg-light">
              <div className="container">
                <div className="text-center mb-5">
                  <span className="badge bg-white text-primary border px-3 py-2 mb-2">
                    Features & Benefits
                  </span>
                  <h2 className="fw-bold">
                    Empower Connect Grow with Forge Alumnus
                  </h2>
                </div>
                <div className="row g-4">
                  {HOME_FEATURES.map((feat, idx) => (
                    <div key={feat.title} className="col-md-4">
                      <div className="card h-100 border-0 shadow-sm p-4 mb-0">
                        <div
                          className="rounded-circle avatar-title mb-3"
                          style={{ width: 54, height: 54 }}
                        >
                          {idx === 0 ? (
                            <Briefcase size={24} />
                          ) : idx === 1 ? (
                            <Building2 size={24} />
                          ) : (
                            <Users size={24} />
                          )}
                        </div>
                        <h4 className="fw-bold mb-2">{feat.title}</h4>
                        <p className="text-muted mb-0">{feat.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Team */}
            <section className="py-5 py-lg-6">
              <div className="container">
                <div className="text-center mb-5">
                  <span className="badge bg-light text-primary border px-3 py-2 mb-2">
                    Team
                  </span>
                  <h2 className="fw-bold">The Minds Behind Forge Alumnus</h2>
                </div>

                <div className="row g-4">
                  <div className="col-md-4">
                    <div className="card h-100 bg-light border-0 p-4 text-center mb-0">
                      <div className="mentor-image d-flex align-items-center justify-content-center fw-bold fs-2 text-primary mb-3">
                        {TEAM_MEMBERS[0].initials}
                      </div>
                      <h5 className="fw-bold mb-1">{TEAM_MEMBERS[0].name}</h5>
                      <p className="text-muted small mb-3">{TEAM_MEMBERS[0].role}</p>
                      <a
                        href={TEAM_MEMBERS[0].linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-primary mx-auto"
                      >
                        LinkedIn Profile
                      </a>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="card h-100 bg-light border-0 p-4 text-center d-flex flex-column justify-content-center mb-0">
                      <div
                        className="rounded-3 bg-primary text-secondary d-inline-flex align-items-center justify-content-center mx-auto mb-3"
                        style={{ width: 64, height: 64 }}
                      >
                        <Users size={28} />
                      </div>
                      <h5 className="fw-bold mb-2">
                        Join the Forge Alumnus Executive Panel Board
                      </h5>
                      <p className="text-muted small mb-3">
                        Be part of a distinguished network of leaders shaping careers,
                        inspiring innovation, and bridging academia with industry excellence.
                      </p>
                      <button
                        type="button"
                        className="btn btn-sm btn-primary mx-auto d-inline-flex align-items-center gap-1"
                        onClick={() => onNavigatePublic('contact')}
                      >
                        Apply Now <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="card h-100 bg-light border-0 p-4 text-center mb-0">
                      <div className="mentor-image d-flex align-items-center justify-content-center fw-bold fs-2 text-primary mb-3">
                        {TEAM_MEMBERS[1].initials}
                      </div>
                      <h5 className="fw-bold mb-1">{TEAM_MEMBERS[1].name}</h5>
                      <p className="text-muted small mb-1">{TEAM_MEMBERS[1].role}</p>
                      <p className="fw-bold small text-primary mb-3">{TEAM_MEMBERS[1].org}</p>
                      <a
                        href={TEAM_MEMBERS[1].linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-primary mx-auto"
                      >
                        LinkedIn Profile
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Our Partners */}
            <section className="py-5 bg-primary text-white">
              <div className="container text-center">
                <span className="bg-member mb-2">Our Partners</span>
                <h2 className="text-white fw-bold mb-4">We Work With</h2>
                <div className="row g-3">
                  {PARTNER_BRANDS.map((brand) => (
                    <div key={brand} className="col-6 col-md-3">
                      <div
                        className="py-4 rounded-3 fw-bold fs-5"
                        style={{ background: 'rgba(255,255,255,0.09)' }}
                      >
                        {brand}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Testimonials */}
            <section className="py-5 py-lg-6">
              <div className="container">
                <div className="text-center mb-4">
                  <h2 className="fw-bold mb-1">Testimonials</h2>
                  <p className="text-muted">What our valuable members said</p>
                </div>

                <div className="card border-0 bg-light p-4 p-md-5 mx-auto" style={{ maxWidth: 880 }}>
                  <div className="row align-items-center g-4">
                    <div className="col-md-3 text-center">
                      <div
                        className="rounded-circle avatar-title mx-auto"
                        style={{ width: 96, height: 96, fontSize: 28 }}
                      >
                        {HOME_TESTIMONIALS[testimonialIdx].initials}
                      </div>
                    </div>
                    <div className="col-md-9">
                      <h4 className="fw-bold mb-2">
                        {HOME_TESTIMONIALS[testimonialIdx].headline}
                      </h4>
                      <p className="text-muted fs-6 mb-3">
                        {HOME_TESTIMONIALS[testimonialIdx].quote}
                      </p>
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <div className="fw-bold text-primary">
                            {HOME_TESTIMONIALS[testimonialIdx].author}
                          </div>
                          <div className="small text-muted">
                            {HOME_TESTIMONIALS[testimonialIdx].role}
                          </div>
                        </div>
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-primary"
                            onClick={() =>
                              setTestimonialIdx(
                                (testimonialIdx - 1 + HOME_TESTIMONIALS.length) %
                                  HOME_TESTIMONIALS.length
                              )
                            }
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-primary"
                            onClick={() =>
                              setTestimonialIdx(
                                (testimonialIdx + 1) % HOME_TESTIMONIALS.length
                              )
                            }
                          >
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Newsletter CTA */}
            <section className="py-5 bg-primary text-white text-center">
              <div className="container" style={{ maxWidth: 660 }}>
                <h2 className="text-white fw-bold mb-2">Still thinking about it ?</h2>
                <p className="text-white-50 mb-4">
                  Sign up for our newsletter and get 10% off your next purchase.
                </p>
                {newsletterDone ? (
                  <div className="alert alert-success py-2 small">
                    Subscribed! Use code <strong>FORGE20</strong> inside Membership Billing.
                  </div>
                ) : (
                  <form
                    className="d-flex flex-column flex-sm-row gap-2 justify-content-center"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (newsletterEmail.trim()) setNewsletterDone(true);
                    }}
                  >
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      required
                    />
                    <button type="submit" className="btn btn-gold px-4">
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </section>

            {/* FAQ */}
            <section className="py-5 py-lg-6">
              <div className="container">
                <div className="text-center mb-5">
                  <h2 className="fw-bold">Frequently Asked Questions</h2>
                  <p className="text-muted">Everything you need to know about Forge Alumnus</p>
                </div>
                <div className="row g-4">
                  {HOME_FAQS.map((faq) => (
                    <div key={faq.question} className="col-md-6 col-lg-4 text-center">
                      <div className="p-4 rounded-4 bg-light h-100">
                        <div
                          className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                          style={{ width: 52, height: 52, background: '#ffd701', color: '#023363' }}
                        >
                          <HelpCircle size={24} />
                        </div>
                        <h5 className="fw-bold mb-2">{faq.question}</h5>
                        <p className="text-muted small mb-0">{faq.answer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {route === 'career-discovery' && (
          <>
            <section className="py-5 bg-primary-subtle">
              <div className="container">
                <div className="row align-items-center g-4">
                  <div className="col-lg-7">
                    <h1 className="display-5 fw-bold text-primary mb-3">
                      DISCOVER <br /> your <span className="underline-fade">CAREER</span>
                    </h1>
                    <p className="fs-5 text-muted mb-4">
                      Download our app for seamless career - access career events, job
                      openings, internships, and savings.
                    </p>
                    <div className="d-flex flex-wrap gap-2 mb-4">
                      <a
                        className="btn btn-primary px-4 py-2 d-inline-flex align-items-center gap-2"
                        href="https://play.google.com/store/apps/details?id=com.forgealumnus.app&hl=en"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Smartphone size={18} className="text-secondary" /> Play Store
                      </a>
                      <a
                        className="btn btn-primary px-4 py-2 d-inline-flex align-items-center gap-2"
                        href="https://apps.apple.com/in/app/forge-alumnus/id6450661962"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Smartphone size={18} className="text-secondary" /> App Store
                      </a>
                      <button
                        type="button"
                        className="btn btn-gold px-4 py-2"
                        onClick={() => onGoStudentPortal(isAuthenticated ? 'dashboard' : 'login')}
                      >
                        {isAuthenticated ? 'Open Dashboard' : 'Student Sign In'}
                      </button>
                    </div>
                    <div className="d-flex gap-5 pt-2">
                      <div>
                        <h4 className="fw-bold text-primary mb-0">17.0k+</h4>
                        <span className="small text-muted">Registrations</span>
                      </div>
                      <div>
                        <h4 className="fw-bold text-primary mb-0">80+</h4>
                        <span className="small text-muted">Resources</span>
                      </div>
                      <div>
                        <h4 className="fw-bold text-primary mb-0">200+</h4>
                        <span className="small text-muted">Events</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-5">
                    <div
                      className="rounded-4 p-5 text-white text-center"
                      style={{ background: 'linear-gradient(135deg, #023363, #0d5aa7)' }}
                    >
                      <Sparkles size={40} className="text-secondary mb-3" />
                      <h4 className="text-white fw-bold mb-2">Student Career Discovery</h4>
                      <p className="text-white-50 small mb-4">
                        Access internships, hackathons, mentorship sessions, and higher education support in one portal.
                      </p>
                      <button
                        type="button"
                        className="btn btn-gold w-100"
                        onClick={() => onGoStudentPortal('register')}
                      >
                        Create Student Account
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Services */}
            <section className="py-5">
              <div className="container">
                <span className="badge bg-light text-primary border px-3 py-2 mb-2">Services</span>
                <h2 className="fw-bold mb-4">
                  Dive Deep Into Our Expertise, Explore All Our Services
                </h2>
                <div className="row g-3">
                  {DISCOVERY_SERVICES.map((svc) => (
                    <div key={svc} className="col-sm-6 col-lg-4">
                      <button
                        type="button"
                        onClick={() => onGoStudentPortal(isAuthenticated ? 'dashboard' : 'login')}
                        className={`w-100 text-start p-4 rounded-3 border-0 d-flex justify-content-between align-items-center ${
                          svc === 'Code-a-thon'
                            ? 'bg-primary text-white'
                            : 'bg-light text-dark'
                        }`}
                      >
                        <span className="fw-bold fs-6">{svc}</span>
                        <ArrowUpRight size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Projects */}
            <section className="py-5 bg-light">
              <div className="container">
                <span className="badge bg-white text-primary border px-3 py-2 mb-2">Projects</span>
                <h2 className="fw-bold mb-4">
                  We specialize in the following corporate events
                </h2>
                <div className="row g-3">
                  {DISCOVERY_PROJECTS.map((proj) => (
                    <div key={proj.title} className="col-sm-6 col-lg-3">
                      <div
                        className="rounded-4 p-4 text-white h-100 d-flex flex-column justify-content-end"
                        style={{
                          background: 'linear-gradient(155deg, #023363 0%, #0d4b8c 100%)',
                          minHeight: 190,
                        }}
                      >
                        <h5 className="text-secondary fw-bold mb-1">{proj.title}</h5>
                        <p className="small text-white-50 mb-0">{proj.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Pricing */}
            <section className="py-5">
              <div className="container">
                <div className="row g-4 align-items-center">
                  <div className="col-lg-5">
                    <span className="badge bg-light text-primary border px-3 py-2 mb-2">
                      Pricing
                    </span>
                    <h2 className="fw-bold mb-3">Choose a plan fits to your needs</h2>
                    <p className="text-muted mb-4">
                      Explore our membership options and choose the plan that best fits your
                      needs. Join Forge Alumnus today and take the first step toward a
                      successful future.
                    </p>
                    <ul className="list-unstyled vstack gap-2 small fw-medium">
                      <li>01 · Industry Connections</li>
                      <li>02 · Comprehensive Career Support</li>
                      <li>03 · Build meaningful professional relationships</li>
                    </ul>
                  </div>
                  <div className="col-lg-7">
                    <div className="row g-3">
                      {MEMBERSHIP_PLANS.slice(1).map((plan) => {
                        const isPro = plan.name === 'Professional';
                        return (
                          <div key={plan.name} className="col-sm-6">
                            <div
                              className={`card h-100 p-4 border-0 ${
                                isPro ? 'bg-primary text-white' : 'bg-light'
                              }`}
                            >
                              <span
                                className={`badge align-self-start mb-2 ${
                                  isPro ? 'bg-member' : 'bg-white text-primary border'
                                }`}
                              >
                                {plan.name}
                              </span>
                              <p className={`small ${isPro ? 'text-white-50' : 'text-muted'}`}>
                                {plan.tagline}
                              </p>
                              <ul className="list-unstyled vstack gap-2 small my-3">
                                {plan.features.map((f) => (
                                  <li key={f} className="d-flex gap-2">
                                    <Check
                                      size={15}
                                      className={isPro ? 'text-secondary' : 'text-primary'}
                                    />
                                    <span>{f}</span>
                                  </li>
                                ))}
                              </ul>
                              <button
                                type="button"
                                className={`btn mt-auto ${
                                  isPro ? 'btn-gold' : 'btn-primary'
                                }`}
                                onClick={() =>
                                  onGoStudentPortal(
                                    isAuthenticated ? 'dashboard' : 'login'
                                  )
                                }
                              >
                                Upgrade
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {route === 'university-center' && (
          <>
            <section className="py-5 bg-primary-subtle">
              <div className="container">
                <div className="row align-items-center g-4">
                  <div className="col-lg-7">
                    <span className="bg-member mb-3">University / Institute Partner</span>
                    <h1 className="display-5 fw-bold text-primary mb-3">
                      Empowering Educational Institutions with Forge Alumnus.
                    </h1>
                    <p className="fs-5 text-muted mb-4">
                      At Forge Alumnus, we understand the evolving needs of educational
                      institutions and the vital role they play in shaping the future of
                      students.
                    </p>
                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-primary px-4 py-2"
                        onClick={() => onNavigatePublic('contact')}
                      >
                        Join Us
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary px-4 py-2"
                        onClick={() => onGoStudentPortal('login')}
                      >
                        Student Portal
                      </button>
                    </div>
                  </div>
                  <div className="col-lg-5">
                    <div className="card border-0 shadow-sm p-4 mb-0">
                      <h5 className="fw-bold text-primary mb-3">
                        Career Development Center Platform
                      </h5>
                      <div className="vstack gap-3">
                        {UNIVERSITY_PILLARS.map((pillar) => (
                          <div key={pillar.num} className="p-3 rounded bg-light">
                            <div className="fw-bold text-primary small">
                              {pillar.num} · {pillar.title}
                            </div>
                            <div className="small text-muted mt-1">{pillar.description}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-5">
              <div className="container">
                <span className="badge bg-light text-primary border px-3 py-2 mb-2">Services</span>
                <h2 className="fw-bold mb-4">
                  Dive Deep Into Our Expertise — Explore All Our Services
                </h2>
                <div className="row g-4">
                  {(showAllUniServices
                    ? UNIVERSITY_SERVICES
                    : UNIVERSITY_SERVICES.slice(0, 6)
                  ).map((svc) => (
                    <div key={svc.title} className="col-md-6 col-lg-4">
                      <div
                        className={`card h-100 p-4 border-0 mb-0 ${
                          svc.featured ? 'bg-primary text-white' : 'bg-light'
                        }`}
                      >
                        <h5 className={`fw-bold mb-2 ${svc.featured ? 'text-secondary' : 'text-primary'}`}>
                          {svc.title}
                        </h5>
                        <p className={`small mb-0 ${svc.featured ? 'text-white-50' : 'text-muted'}`}>
                          {svc.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    className="btn btn-link p-0 fw-bold text-primary d-inline-flex align-items-center gap-1"
                    onClick={() => setShowAllUniServices(!showAllUniServices)}
                  >
                    {showAllUniServices ? 'Show fewer services' : 'View all services'}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {route === 'contact' && (
          <section className="py-5">
            <div className="container" style={{ maxWidth: 960 }}>
              <div className="text-center mb-5">
                <h1 className="fw-bold text-primary mb-2">Let&apos;s get in touch.</h1>
                <p className="text-muted">
                  Feel free to reach out to us using the options below, and our dedicated team
                  will respond to your inquiries promptly.
                </p>
              </div>

              <div className="card border-0 shadow-sm overflow-hidden">
                <div className="row g-0">
                  <div className="col-lg-5 bg-primary text-white p-4 p-lg-5 d-flex flex-column justify-content-between">
                    <div>
                      <span className="bg-member mb-3">Let&apos;s Meet For Coffee</span>
                      <h4 className="text-white fw-bold mb-3">Forge Alumnus Services Pvt. Ltd</h4>
                      <div className="vstack gap-3 small text-white-50">
                        <div className="d-flex gap-2">
                          <MapPin size={18} className="text-secondary flex-shrink-0" />
                          <span>
                            Level 11, Prestige Trade Towers, MG Palace Road, Bangalore, India.
                            KA - 560001
                          </span>
                        </div>
                        <div className="d-flex gap-2">
                          <Mail size={18} className="text-secondary flex-shrink-0" />
                          <span>support@forgealumnus.com</span>
                        </div>
                        <div className="d-flex gap-2">
                          <Phone size={18} className="text-secondary flex-shrink-0" />
                          <span>+91 8031411741</span>
                        </div>
                      </div>
                    </div>
                    <div className="small text-white-50 pt-4">
                      Partnering with students, universities, and global employers.
                    </div>
                  </div>

                  <div className="col-lg-7 p-4 p-lg-5 bg-light">
                    {contactSent && (
                      <div className="alert alert-success small">
                        Message received! Our Forge Alumnus team will get back to you shortly.
                      </div>
                    )}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setContactSent(true);
                        setContactForm({
                          name: '',
                          email: '',
                          phone: '',
                          college: '',
                          message: '',
                        });
                      }}
                    >
                      <p className="small text-muted mb-3">
                        Have a question or feedback? Fill out the form below, and we&apos;ll get
                        back to you as soon as possible.
                      </p>
                      <div className="row g-3">
                        <div className="col-sm-6">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Full name"
                            value={contactForm.name}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, name: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-sm-6">
                          <input
                            type="email"
                            className="form-control"
                            placeholder="Your email"
                            value={contactForm.email}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, email: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-sm-6">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Phone Number"
                            value={contactForm.phone}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, phone: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-sm-6">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="College"
                            value={contactForm.college}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, college: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-12">
                          <textarea
                            className="form-control"
                            rows={4}
                            placeholder="Your message.."
                            value={contactForm.message}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, message: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-12">
                          <button type="submit" className="btn btn-primary px-4">
                            Send message
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Bottom Scaling CTA */}
        <section className="py-5">
          <div className="container">
            <div className="rounded-4 bg-primary text-white p-5 text-center">
              <h2 className="text-white fw-bold mb-2">
                Start scaling your career with Forge Alumnus.
              </h2>
              <p className="text-white-50 mx-auto mb-4" style={{ maxWidth: 620 }}>
                Unlock exclusive career opportunities, industry insights, and entrepreneurial
                resources right from your mobile or student dashboard.
              </p>
              <button
                type="button"
                className="btn btn-gold px-4 py-2 d-inline-flex align-items-center gap-2"
                onClick={() => onNavigatePublic('contact')}
              >
                Contact Us <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Footer matching forgealumnus.com */}
      <footer className="bg-light border-top pt-5 pb-4">
        <div className="container">
          <div className="row g-4 pb-4 border-bottom">
            <div className="col-lg-4">
              <ForgeLogo variant="wordmark-dark" height={34} />
              <p className="small text-muted mt-3">
                Join hands with Forge Alumnus to empower your students and build a
                future-ready campus. Let us help you provide unparalleled career development
                opportunities that will shape the leaders of tomorrow.
              </p>
            </div>
            <div className="col-6 col-lg-2">
              <h6 className="fw-bold mb-3">Company</h6>
              <ul className="list-unstyled vstack gap-2 small">
                <li>
                  <button
                    type="button"
                    className="btn btn-link p-0 text-muted small"
                    onClick={() => onNavigatePublic('home')}
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="btn btn-link p-0 text-muted small"
                    onClick={() => onNavigatePublic('career-discovery')}
                  >
                    Career Discovery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="btn btn-link p-0 text-muted small"
                    onClick={() => onNavigatePublic('university-center')}
                  >
                    Career Discovery Center
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="btn btn-link p-0 text-muted small"
                    onClick={() => onNavigatePublic('corporate-login')}
                  >
                    Corporate
                  </button>
                </li>
              </ul>
            </div>
            <div className="col-6 col-lg-3">
              <h6 className="fw-bold mb-3">Mobile</h6>
              <div className="vstack gap-2" style={{ maxWidth: 185 }}>
                <a
                  href="https://play.google.com/store/apps/details?id=com.forgealumnus.app&hl=en"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm d-flex align-items-center justify-content-center gap-2"
                >
                  <Smartphone size={16} className="text-secondary" /> Play Store
                </a>
                <a
                  href="https://apps.apple.com/in/app/forge-alumnus/id6450661962"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm d-flex align-items-center justify-content-center gap-2"
                >
                  <Smartphone size={16} className="text-secondary" /> App Store
                </a>
              </div>
            </div>
            <div className="col-lg-3">
              <h6 className="fw-bold mb-3">Contact</h6>
              <div className="vstack gap-2 small text-muted">
                <div>
                  Level 11, Prestige Trade Towers, MG Palace Road, Bangalore, India. KA - 560001
                </div>
                <div>support@forgealumnus.com</div>
                <div>+91 8031411741</div>
              </div>
            </div>
          </div>
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center pt-3 small text-muted gap-2">
            <div>© 2026 Forgealumnus All Rights Reserved.</div>
            <div className="d-flex gap-3">
              <span>Terms of use</span>
              <span>Privacy policy</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
