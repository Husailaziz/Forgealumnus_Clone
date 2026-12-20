import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BarChart2,
  Bell,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Calendar,
  CalendarCheck,
  ChevronDown,
  Code2,
  Copy,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  Home,
  LayoutGrid,
  LogOut,
  Menu,
  Moon,
  Phone,
  RefreshCw,
  Settings,
  Share2,
  Sun,
  TrendingUp,
  User,
} from 'lucide-react';
import { DashboardSection, NotificationItem, StudentProfile } from '../types';
import { ForgeLogo } from './ForgeLogo';
import { PublicRoute } from './PublicPages';

interface DashboardLayoutProps {
  student: StudentProfile;
  activeSection: DashboardSection;
  onSelectSection: (section: DashboardSection) => void;
  onBackSection: () => void;
  onOpenPublicPage: (route: PublicRoute) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onLogout: () => void;
  onNotify: (msg: string) => void;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  student,
  activeSection,
  onSelectSection,
  onBackSection,
  onOpenPublicPage,
  darkMode,
  onToggleDarkMode,
  notifications,
  onMarkAllRead,
  onLogout,
  onNotify,
  children,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesExpanded, setCoursesExpanded] = useState(false);
  const [notiOpen, setNotiOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [botOpen, setBotOpen] = useState(false);
  const [botQuery, setBotQuery] = useState('');
  const [botReplies, setBotReplies] = useState<string[]>([
    `Hi ${student.firstName}! Ask me about upcoming Events, Courses, Internships, or Mentorship booking.`,
  ]);
  const topbarMenusRef = useRef<HTMLDivElement | null>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (topbarMenusRef.current && !topbarMenusRef.current.contains(e.target as Node)) {
        setNotiOpen(false);
        setAppsOpen(false);
        setProfileMenuOpen(false);
        setSettingsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNotiOpen(false);
        setAppsOpen(false);
        setProfileMenuOpen(false);
        setSettingsOpen(false);
        setSupportOpen(false);
        setBotOpen(false);
        setMobileOpen(false);
        document.body.classList.remove('sidebar-enable');
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const mainMenuItems: { id: DashboardSection; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home size={17} /> },
    { id: 'my-activity', label: 'My Activity', icon: <GraduationCap size={17} /> },
    { id: 'leaderboard', label: 'Leaderboard', icon: <BarChart2 size={17} /> },
    { id: 'events', label: 'Events', icon: <Calendar size={17} /> },
    { id: 'college-events', label: 'College Events', icon: <Building2 size={17} /> },
  ];

  const studentHubItems: {
    id: DashboardSection;
    label: string;
    icon: React.ReactNode;
    pill?: string;
    hasDropdown?: boolean;
  }[] = [
    { id: 'resume-builder', label: 'Resume Builder', icon: <FileText size={17} /> },
    { id: 'portfolio-builder', label: 'Portfolio Builder', icon: <Globe size={17} /> },
    { id: 'compiler', label: 'Compiler', icon: <Code2 size={17} /> },
    { id: 'courses', label: 'Courses', icon: <BookOpen size={17} />, hasDropdown: true },
    { id: 'higher-education', label: 'Higher Education', icon: <GraduationCap size={17} /> },
    { id: 'appointments', label: 'Appointments', icon: <CalendarCheck size={17} /> },
    { id: 'my-calendar', label: 'My Calendar', icon: <Calendar size={17} /> },
    {
      id: 'career-hub',
      label: 'Career Hub',
      icon: <TrendingUp size={17} />,
      pill: 'Professional',
    },
    { id: 'college-career-hub', label: 'College Career Hub', icon: <TrendingUp size={17} /> },
    { id: 'entrepreneurship', label: 'Entrepreneurship', icon: <Briefcase size={17} /> },
  ];

  const handleToggleSidebar = () => {
    if (window.innerWidth < 992) {
      const next = !mobileOpen;
      setMobileOpen(next);
      document.body.classList.toggle('sidebar-enable', next);
    } else {
      const next = !collapsed;
      setCollapsed(next);
      document.body.classList.toggle('vertical-collpsed', next);
    }
  };

  const handleNavClick = (section: DashboardSection) => {
    onSelectSection(section);
    if (window.innerWidth < 992) {
      setMobileOpen(false);
      document.body.classList.remove('sidebar-enable');
    }
  };

  const closeAllDropdowns = () => {
    setNotiOpen(false);
    setAppsOpen(false);
    setProfileMenuOpen(false);
    setSettingsOpen(false);
  };

  const handleCopyId = () => {
    navigator.clipboard?.writeText(student.membershipId).catch(() => {});
    onNotify(`Copied Membership ID: ${student.membershipId}`);
  };

  const handleShare = () => {
    const shareText = `Join me on Forge Alumnus! Membership ID: ${student.membershipId}`;
    navigator.clipboard?.writeText(shareText).catch(() => {});
    onNotify('Referral invite link copied to clipboard!');
  };

  const handleBotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = botQuery.trim();
    if (!q) return;
    let reply =
      'You can explore 196 Events, 51 Courses, and 174 Career Opportunities from your sidebar!';
    if (q.toLowerCase().includes('event')) {
      reply =
        'Open "Events" in MAIN MENU to view 4 events in a row and register in 1 click.';
    } else if (q.toLowerCase().includes('mentor')) {
      reply =
        'Click "Select Mentor" on your Dashboard or open "Appointments" to book a 1:1 session.';
    } else if (q.toLowerCase().includes('course')) {
      reply =
        'Visit "Courses" in STUDENT HUB to continue Python & AIML or C++ DSA tracks.';
    }
    setBotReplies((prev) => [...prev, `You: ${q}`, `Forge AI: ${reply}`]);
    setBotQuery('');
  };

  return (
    <div id="layout-wrapper">
      {mobileOpen && (
        <div
          className="sidebar-backdrop d-lg-none"
          onClick={() => {
            setMobileOpen(false);
            document.body.classList.remove('sidebar-enable');
          }}
        />
      )}

      {/* Topbar matching screenshot */}
      <header id="page-topbar">
        <div className="d-flex justify-content-between align-items-center h-100 px-3 px-lg-4">
          {/* Left Topbar Controls: Hamburger, Refresh, Back */}
          <div className="d-flex align-items-center gap-1">
            <button
              type="button"
              className="header-item px-2"
              onClick={handleToggleSidebar}
              title="Toggle sidebar"
              aria-label="Toggle sidebar"
            >
              <Menu size={19} />
            </button>
            <button
              type="button"
              className="header-item px-2"
              onClick={() => onNotify('Dashboard synced with latest updates')}
              title="Refresh data"
              aria-label="Refresh"
            >
              <RefreshCw size={17} />
            </button>
            <button
              type="button"
              className="header-item px-2"
              onClick={onBackSection}
              title="Go back"
              aria-label="Back"
            >
              <ArrowLeft size={17} />
            </button>
            <span className="d-md-none small fw-semibold text-primary text-capitalize ms-1 text-truncate" style={{ maxWidth: 110 }}>
              {activeSection.replace(/-/g, ' ')}
            </span>
          </div>

          {/* Right Topbar Controls: Copy, Share, Apps, Bell (9), Profile Dropdown, Settings */}
          <div className="d-flex align-items-center gap-1" ref={topbarMenusRef}>
            <button
              type="button"
              className="header-item px-2"
              onClick={handleCopyId}
              title="Copy Membership ID"
              aria-label="Copy Membership ID"
            >
              <Copy size={17} />
            </button>

            <button
              type="button"
              className="header-item px-2"
              onClick={handleShare}
              title="Share invite link"
              aria-label="Share"
            >
              <Share2 size={17} />
            </button>

            {/* Quick Apps Grid */}
            <div className="position-relative">
              <button
                type="button"
                className="header-item px-2"
                onClick={() => {
                  const next = !appsOpen;
                  closeAllDropdowns();
                  setAppsOpen(next);
                }}
                title="Quick Launch"
                aria-label="Quick Apps"
              >
                <LayoutGrid size={18} />
              </button>

              {appsOpen && (
                <div
                  className="dropdown-menu dropdown-menu-end show p-3 shadow-lg border-0"
                  style={{ width: 250, right: 0, top: '100%' }}
                >
                  <div className="fw-semibold small mb-2">Quick Switch</div>
                  <div className="row g-2">
                    <div className="col-6">
                      <button
                        type="button"
                        className="btn btn-light btn-sm w-100"
                        onClick={() => {
                          setAppsOpen(false);
                          handleNavClick('events');
                        }}
                      >
                        Events
                      </button>
                    </div>
                    <div className="col-6">
                      <button
                        type="button"
                        className="btn btn-light btn-sm w-100"
                        onClick={() => {
                          setAppsOpen(false);
                          handleNavClick('compiler');
                        }}
                      >
                        Compiler
                      </button>
                    </div>
                    <div className="col-6">
                      <button
                        type="button"
                        className="btn btn-light btn-sm w-100"
                        onClick={() => {
                          setAppsOpen(false);
                          handleNavClick('courses');
                        }}
                      >
                        Courses
                      </button>
                    </div>
                    <div className="col-6">
                      <button
                        type="button"
                        className="btn btn-light btn-sm w-100"
                        onClick={() => {
                          setAppsOpen(false);
                          onOpenPublicPage('home');
                        }}
                      >
                        Public Site
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Notification Bell with Badge */}
            <div className="position-relative">
              <button
                type="button"
                className="header-item px-2 position-relative"
                onClick={() => {
                  const next = !notiOpen;
                  closeAllDropdowns();
                  setNotiOpen(next);
                }}
                aria-label="Notifications"
              >
                <Bell size={18} />
                <span
                  className="position-absolute badge rounded-pill"
                  style={{
                    top: 13,
                    right: 2,
                    backgroundColor: '#3b66f5',
                    color: '#fff',
                    fontSize: 10,
                    padding: '2px 5px',
                  }}
                >
                  {unreadCount > 0 ? Math.max(9, unreadCount) : 0}
                </span>
              </button>

              {notiOpen && (
                <div
                  className="dropdown-menu dropdown-menu-end show p-0 shadow-lg border-0"
                  style={{ width: 310, right: 0, top: '100%' }}
                >
                  <div className="p-3 border-bottom d-flex justify-content-between align-items-center">
                    <h6 className="m-0 fw-semibold">Notifications</h6>
                    <button
                      type="button"
                      className="btn btn-link btn-sm p-0 text-primary"
                      onClick={onMarkAllRead}
                    >
                      Mark all read
                    </button>
                  </div>
                  <div style={{ maxHeight: 270, overflowY: 'auto' }}>
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 border-bottom small ${n.unread ? 'bg-primary-subtle' : ''}`}
                      >
                        <div className="fw-semibold mb-1">{n.title}</div>
                        <div className="text-muted mb-1">{n.message}</div>
                        <div className="text-muted" style={{ fontSize: 11 }}>
                          {n.time}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Student Avatar + Name Dropdown */}
            <div className="position-relative">
              <button
                type="button"
                className="header-item gap-2 px-2"
                onClick={() => {
                  const next = !profileMenuOpen;
                  closeAllDropdowns();
                  setProfileMenuOpen(next);
                }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: 30,
                    height: 30,
                    backgroundColor: '#000000',
                    color: '#ffffff',
                    fontSize: 11,
                    fontWeight: 600,
                  }}
                >
                  {student.firstName.charAt(0).toUpperCase()}
                </div>
                <span className="d-none d-sm-inline-block small fw-medium">
                  {student.firstName} {student.lastName}
                </span>
                <ChevronDown size={14} className="d-none d-sm-inline-block" />
              </button>

              {profileMenuOpen && (
                <div
                  className="dropdown-menu dropdown-menu-end show shadow-lg border-0 py-2"
                  style={{ right: 0, top: '100%', minWidth: 210 }}
                >
                  <div className="px-3 py-2 border-bottom">
                    <div className="fw-semibold small">
                      {student.firstName} {student.lastName}
                    </div>
                    <div className="text-muted" style={{ fontSize: 11 }}>
                      {student.membershipId} · {student.branch}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="dropdown-item d-flex align-items-center gap-2 py-2"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      handleNavClick('profile');
                    }}
                  >
                    <User size={15} /> My Profile
                  </button>
                  <button
                    type="button"
                    className="dropdown-item d-flex align-items-center gap-2 py-2"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      handleNavClick('membership');
                    }}
                  >
                    <CreditCard size={15} /> Upgrade Plan ({student.plan})
                  </button>
                  <button
                    type="button"
                    className="dropdown-item d-flex align-items-center gap-2 py-2"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onOpenPublicPage('home');
                    }}
                  >
                    <Globe size={15} /> Forge Alumnus Home
                  </button>
                  <div className="dropdown-divider" />
                  <button
                    type="button"
                    className="dropdown-item text-danger d-flex align-items-center gap-2 py-2"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onLogout();
                    }}
                  >
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>

            {/* Settings Gear */}
            <div className="position-relative">
              <button
                type="button"
                className="header-item px-2"
                onClick={() => {
                  const next = !settingsOpen;
                  closeAllDropdowns();
                  setSettingsOpen(next);
                }}
                title="Settings"
                aria-label="Settings"
              >
                <Settings size={18} />
              </button>

              {settingsOpen && (
                <div
                  className="dropdown-menu dropdown-menu-end show shadow-lg border-0 p-3"
                  style={{ right: 0, top: '100%', width: 230 }}
                >
                  <div className="fw-semibold small mb-2">Portal Settings</div>
                  <button
                    type="button"
                    className="btn btn-light btn-sm w-100 d-flex align-items-center justify-content-between mb-2"
                    onClick={onToggleDarkMode}
                  >
                    <span>{darkMode ? 'Light Theme' : 'Dark Theme'}</span>
                    {darkMode ? <Sun size={14} /> : <Moon size={14} />}
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm w-100"
                    onClick={() => {
                      setSettingsOpen(false);
                      handleNavClick('profile');
                    }}
                  >
                    Edit Profile Settings
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Left Vertical Menu (#023363) matching screenshot */}
      <aside className="vertical-menu">
        <div className="navbar-brand-box">
          {collapsed ? (
            <ForgeLogo variant="key" height={32} />
          ) : (
            <ForgeLogo variant="wordmark-light" height={32} />
          )}
        </div>

        <div className="sidebar-scroll">
          {/* MAIN MENU */}
          <div>
            <div className="menu-title">MAIN MENU</div>
            <ul className="metismenu">
              {mainMenuItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`nav-btn ${isActive ? 'active' : ''}`}
                      onClick={() => handleNavClick(item.id)}
                      title={item.label}
                    >
                      <span className="flex-shrink-0">{item.icon}</span>
                      <span className="nav-label flex-grow-1">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* STUDENT HUB */}
          <div className="mt-2">
            <div className="menu-title">STUDENT HUB</div>
            <ul className="metismenu">
              {studentHubItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`nav-btn ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        if (item.hasDropdown) {
                          setCoursesExpanded(!coursesExpanded);
                        }
                        handleNavClick(item.id);
                      }}
                      title={item.label}
                    >
                      <span className="flex-shrink-0">{item.icon}</span>
                      <span className="nav-label flex-grow-1">{item.label}</span>
                      {item.pill && (
                        <span className="nav-badge professional-pill">{item.pill}</span>
                      )}
                      {item.hasDropdown && (
                        <ChevronDown
                          size={14}
                          className="nav-badge"
                          style={{
                            transform: coursesExpanded ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.2s',
                          }}
                        />
                      )}
                    </button>
                    {item.hasDropdown && coursesExpanded && !collapsed && (
                      <div className="ps-5 pb-1 d-flex flex-column gap-1">
                        <button
                          type="button"
                          className="btn btn-link btn-sm text-start text-white-50 text-decoration-none py-1"
                          onClick={() => handleNavClick('courses')}
                        >
                          All Courses (51)
                        </button>
                        <button
                          type="button"
                          className="btn btn-link btn-sm text-start text-white-50 text-decoration-none py-1"
                          onClick={() => handleNavClick('courses')}
                        >
                          My Enrolled Courses
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="page-content container-fluid">{children}</div>
        <footer className="footer">
          <div className="container-fluid d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
            <div>Copyright Forge Alumnus Services Pvt. Ltd © 2021-2026. All Rights Reserved.</div>
            <div>Student Portal · Accelerating Futures</div>
          </div>
        </footer>
      </main>

      {/* Bottom-right Floating Support & Assistant Buttons matching screenshot */}
      <div className="floating-fab-stack">
        <button
          type="button"
          className="floating-fab-btn"
          title="Contact Support"
          onClick={() => {
            setSupportOpen(true);
            setBotOpen(false);
          }}
        >
          <Phone size={19} />
        </button>
        <button
          type="button"
          className="floating-fab-btn"
          title="Forge AI Assistant"
          onClick={() => {
            setBotOpen(!botOpen);
            setSupportOpen(false);
          }}
        >
          <Bot size={20} />
        </button>
      </div>

      {/* Support Quick Modal */}
      {supportOpen && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}
          tabIndex={-1}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-semibold">Forge Student Support</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSupportOpen(false)}
                />
              </div>
              <div className="modal-body small">
                <p className="mb-2">
                  Need help with your Membership ID (<strong>{student.membershipId}</strong>),
                  events, or career counseling?
                </p>
                <div className="p-3 rounded bg-light vstack gap-1">
                  <div>
                    <strong>Email:</strong> support@forgealumnus.com
                  </div>
                  <div>
                    <strong>Helpline:</strong> +91 8031411741
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSupportOpen(false)}
                >
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setSupportOpen(false);
                    onOpenPublicPage('contact');
                  }}
                >
                  Open Contact Page
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chatbot Assistant Popover */}
      {botOpen && (
        <div className="card shadow-lg border-0 position-fixed bot-popover-panel">
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center py-2">
            <span className="small fw-semibold">Forge Career Assistant</span>
            <button
              type="button"
              className="btn-close btn-close-white btn-sm"
              onClick={() => setBotOpen(false)}
            />
          </div>
          <div
            className="card-body p-3 vstack gap-2"
            style={{ maxHeight: 220, overflowY: 'auto' }}
          >
            {botReplies.map((line, i) => (
              <div
                key={i}
                className={`p-2 rounded small ${
                  line.startsWith('You:') ? 'bg-primary-subtle ms-4' : 'bg-light me-3'
                }`}
              >
                {line}
              </div>
            ))}
          </div>
          <form onSubmit={handleBotSubmit} className="card-footer p-2 d-flex gap-1">
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Ask about events, courses..."
              value={botQuery}
              onChange={(e) => setBotQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
