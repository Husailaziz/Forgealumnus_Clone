import React, { useEffect, useState } from 'react';
import { AuthPages } from './components/AuthPages';
import {
  MembershipSection,
  ProfileSection,
} from './components/AccountSections';
import { EventsSection, JobsSection } from './components/CareerSections';
import { DashboardLayout } from './components/DashboardLayout';
import { OverviewSection } from './components/OverviewSection';
import { PortfolioBuilderSection } from './components/PortfolioBuilderSection';
import { PublicPages, PublicRoute } from './components/PublicPages';
import { ResumeBuilderSection } from './components/ResumeBuilderSection';
import {
  AppointmentsSection,
  CompilerSection,
  CoursesSection,
  EntrepreneurshipSection,
  HigherEducationSection,
  LeaderboardSection,
  MyActivitySection,
  MyCalendarSection,
} from './components/StudentHubSections';
import {
  DEFAULT_STUDENT,
  INITIAL_APPLICATIONS,
  INITIAL_ATTENDED_EVENT_IDS,
  INITIAL_NOTIFICATIONS,
} from './data/mockData';
import {
  ApplicationRecord,
  AuthRoute,
  DashboardSection,
  EventItem,
  JobItem,
  MembershipTier,
  MentorItem,
  NotificationItem,
  StudentProfile,
} from './types';

const STORAGE_KEY = 'forge_alumnus_student_portal_v2';

interface PersistedState {
  isAuthenticated: boolean;
  student: StudentProfile;
  applications: ApplicationRecord[];
  savedJobIds: string[];
  attendedEventIds: string[];
  notifications: NotificationItem[];
  darkMode: boolean;
}

function getInitialLocation(): {
  viewMode: 'public' | 'student';
  publicRoute: PublicRoute;
  authRoute: AuthRoute;
} {
  const path = window.location.pathname.toLowerCase();
  if (path.includes('career/discovery')) {
    return { viewMode: 'public', publicRoute: 'career-discovery', authRoute: 'login' };
  }
  if (path.includes('career/development/center')) {
    return { viewMode: 'public', publicRoute: 'university-center', authRoute: 'login' };
  }
  if (path.includes('forge/login')) {
    return { viewMode: 'public', publicRoute: 'corporate-login', authRoute: 'login' };
  }
  if (path.includes('contact')) {
    return { viewMode: 'public', publicRoute: 'contact', authRoute: 'login' };
  }
  if (path.includes('student/register')) {
    return { viewMode: 'student', publicRoute: 'home', authRoute: 'register' };
  }
  if (path.includes('student/forgot')) {
    return { viewMode: 'student', publicRoute: 'home', authRoute: 'forgot-password' };
  }
  if (path.includes('student/login')) {
    return { viewMode: 'student', publicRoute: 'home', authRoute: 'login' };
  }
  return { viewMode: 'student', publicRoute: 'home', authRoute: 'login' };
}

export const App: React.FC = () => {
  const [persisted, setPersisted] = useState<PersistedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        return {
          isAuthenticated: parsed.isAuthenticated ?? true,
          student: parsed.student ?? DEFAULT_STUDENT,
          applications: parsed.applications ?? INITIAL_APPLICATIONS,
          savedJobIds: parsed.savedJobIds ?? ['job-2'],
          attendedEventIds: parsed.attendedEventIds ?? INITIAL_ATTENDED_EVENT_IDS,
          notifications: parsed.notifications ?? INITIAL_NOTIFICATIONS,
          darkMode: parsed.darkMode ?? false,
        };
      }
    } catch {
      // Fall back to default state matching the student dashboard
    }
    return {
      isAuthenticated: true,
      student: DEFAULT_STUDENT,
      applications: INITIAL_APPLICATIONS,
      savedJobIds: ['job-2'],
      attendedEventIds: INITIAL_ATTENDED_EVENT_IDS,
      notifications: INITIAL_NOTIFICATIONS,
      darkMode: false,
    };
  });

  const initialLoc = getInitialLocation();
  const [viewMode, setViewMode] = useState<'public' | 'student'>(initialLoc.viewMode);
  const [publicRoute, setPublicRoute] = useState<PublicRoute>(initialLoc.publicRoute);
  const [authRoute, setAuthRoute] = useState<AuthRoute>(initialLoc.authRoute);
  const [sectionHistory, setSectionHistory] = useState<DashboardSection[]>(['dashboard']);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activeSection = sectionHistory[sectionHistory.length - 1];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota issues
    }
  }, [persisted]);

  useEffect(() => {
    if (viewMode === 'student' && persisted.isAuthenticated && persisted.darkMode) {
      document.documentElement.setAttribute('data-bs-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-bs-theme');
    }
  }, [viewMode, persisted.isAuthenticated, persisted.darkMode]);

  useEffect(() => {
    if (viewMode === 'public') {
      const titles: Record<PublicRoute, string> = {
        home: 'Home - Forge Alumnus',
        'career-discovery': 'Forge Alumnus | Career Discovery',
        'university-center': 'Forge Alumnus | University & Institute',
        'corporate-login': 'Forge Alumnus | Corporate',
        contact: 'Forge Alumnus | Contact Us',
      };
      document.title = titles[publicRoute];
    } else if (!persisted.isAuthenticated) {
      if (authRoute === 'register') {
        document.title = 'Forge Alumnus | Student Register';
      } else if (authRoute === 'forgot-password') {
        document.title = 'Forge Alumnus | Forgot Password';
      } else {
        document.title = 'Forge Alumnus | Student Login';
      }
    } else {
      document.title = 'Forge Alumnus | Student Dashboard';
    }
  }, [viewMode, publicRoute, persisted.isAuthenticated, authRoute]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const selectSection = (section: DashboardSection) => {
    setSelectedEventId(null);
    setSectionHistory((prev) =>
      prev[prev.length - 1] === section ? prev : [...prev, section]
    );
    window.scrollTo(0, 0);
  };

  const goBackSection = () => {
    if (selectedEventId) {
      setSelectedEventId(null);
      return;
    }
    setSectionHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  };

  const navigatePublic = (route: PublicRoute) => {
    setViewMode('public');
    setPublicRoute(route);
    const paths: Record<PublicRoute, string> = {
      home: '/',
      'career-discovery': '/career/discovery',
      'university-center': '/career/development/center',
      'corporate-login': '/forge/login',
      contact: '/contact',
    };
    window.history.replaceState(null, '', paths[route]);
    window.scrollTo(0, 0);
  };

  const navigateAuth = (route: AuthRoute) => {
    setViewMode('student');
    setAuthRoute(route);
    const targetPath =
      route === 'register'
        ? '/student/register'
        : route === 'forgot-password'
          ? '/student/forgot/password'
          : '/student/login';
    window.history.replaceState(null, '', targetPath);
  };

  const handleLogin = (identifier: string, _password: string) => {
    const normalized = identifier.toLowerCase();
    const matchesExisting =
      normalized === persisted.student.email.toLowerCase() ||
      normalized === persisted.student.membershipId.toLowerCase() ||
      normalized.includes('@') ||
      normalized.startsWith('fas') ||
      normalized.startsWith('fa-');

    if (!matchesExisting) {
      return {
        ok: false,
        error: 'Invalid Email ID or Membership ID. Try your email or FAS2607505.',
      };
    }

    setPersisted((prev) => ({
      ...prev,
      isAuthenticated: true,
    }));
    window.history.replaceState(null, '', '/student/dashboard');
    showToast('Logged in successfully!!');
    return { ok: true };
  };

  const handleDemoLogin = () => {
    setPersisted((prev) => ({
      ...prev,
      isAuthenticated: true,
      student: DEFAULT_STUDENT,
    }));
    window.history.replaceState(null, '', '/student/dashboard');
    showToast('Welcome back to Forge Alumnus Student Dashboard!');
  };

  const handleRegister = (payload: {
    firstName: string;
    lastName: string;
    phone: string;
    college: string;
    email: string;
    password: string;
    plan: MembershipTier;
    referredBy: string;
  }) => {
    const newStudent: StudentProfile = {
      ...DEFAULT_STUDENT,
      id: `stu-${Date.now()}`,
      membershipId: `FAS${Math.floor(2600000 + Math.random() * 89999)}`,
      firstName: payload.firstName,
      lastName: payload.lastName,
      phone: payload.phone,
      college: payload.college,
      email: payload.email,
      plan: payload.plan,
      referredBy: payload.referredBy,
    };

    setPersisted((prev) => ({
      ...prev,
      isAuthenticated: true,
      student: newStudent,
      notifications: [
        {
          id: `noti-${Date.now()}`,
          title: 'Welcome to Forge Alumnus!',
          message: `Your Membership ID ${newStudent.membershipId} is active on the ${newStudent.plan} plan.`,
          time: 'Just now',
          unread: true,
        },
        ...prev.notifications,
      ],
    }));
    window.history.replaceState(null, '', '/student/dashboard');
    showToast('Registered Successfully! Redirecting to dashboard...');
    return newStudent;
  };

  const handleLogout = () => {
    setPersisted((prev) => ({ ...prev, isAuthenticated: false }));
    navigateAuth('login');
  };

  const handleApplyJob = (job: JobItem, note?: string) => {
    if (persisted.applications.some((a) => a.kind === 'Job' && a.targetId === job.id)) return;
    const record: ApplicationRecord = {
      id: `app-${Date.now()}`,
      kind: 'Job',
      targetId: job.id,
      title: job.title,
      name: job.company,
      organization: job.company,
      dateTime: `${job.deadline} · Applied`,
      status: 'Under Review',
      details: note ? 'Cover note attached' : 'Resume submitted',
    };
    setPersisted((prev) => ({
      ...prev,
      applications: [record, ...prev.applications],
      notifications: [
        {
          id: `noti-${Date.now()}`,
          title: `Applied to ${job.company}`,
          message: `Your application for ${job.title} has been submitted.`,
          time: 'Just now',
          unread: true,
        },
        ...prev.notifications,
      ],
    }));
    showToast(`Application submitted for ${job.title}`);
  };

  const handleRegisterEvent = (evt: EventItem) => {
    if (persisted.applications.some((a) => a.kind === 'Event' && a.targetId === evt.id)) return;
    const ticket = `#FA-${Math.floor(100 + Math.random() * 899)}`;
    const record: ApplicationRecord = {
      id: `app-${Date.now()}`,
      kind: 'Event',
      targetId: evt.id,
      title: evt.title,
      name: evt.host,
      organization: evt.host,
      dateTime: `${evt.date} · ${evt.time}`,
      status: 'Registered',
      details: `Pass ${ticket}`,
    };
    setPersisted((prev) => ({
      ...prev,
      applications: [record, ...prev.applications],
      notifications: [
        {
          id: `noti-${Date.now()}`,
          title: `Event Pass Issued: ${evt.title}`,
          message: `Your pass ${ticket} for ${evt.date} is ready.`,
          time: 'Just now',
          unread: true,
        },
        ...prev.notifications,
      ],
    }));
    showToast(`Registered for ${evt.title} (Pass ${ticket})`);
  };

  const handleMarkAttended = (evt: EventItem) => {
    setPersisted((prev) => ({
      ...prev,
      attendedEventIds: prev.attendedEventIds.includes(evt.id)
        ? prev.attendedEventIds
        : [...prev.attendedEventIds, evt.id],
    }));
    showToast(`Marked "${evt.title}" as attended!`);
  };

  const handleBookMentor = (mentor: MentorItem, topic: string) => {
    if (persisted.applications.some((a) => a.kind === 'Mentorship' && a.targetId === mentor.id))
      return;
    const record: ApplicationRecord = {
      id: `app-${Date.now()}`,
      kind: 'Mentorship',
      targetId: mentor.id,
      title: `1:1 ${topic}`,
      name: mentor.name,
      organization: mentor.company,
      dateTime: mentor.nextSlot,
      status: 'Confirmed',
      details: 'Meeting link ready',
    };
    setPersisted((prev) => ({
      ...prev,
      applications: [record, ...prev.applications],
      notifications: [
        {
          id: `noti-${Date.now()}`,
          title: 'Appointment Confirmed',
          message: `${mentor.name} confirmed ${mentor.nextSlot} (${topic}).`,
          time: 'Just now',
          unread: true,
        },
        ...prev.notifications,
      ],
    }));
    showToast(`Booked 1:1 appointment with ${mentor.name}`);
  };

  if (viewMode === 'public') {
    return (
      <PublicPages
        route={publicRoute}
        isAuthenticated={persisted.isAuthenticated}
        onNavigatePublic={navigatePublic}
        onGoStudentPortal={(mode = 'login') => {
          setViewMode('student');
          if (mode === 'dashboard' && persisted.isAuthenticated) {
            window.history.replaceState(null, '', '/student/dashboard');
          } else if (mode === 'register') {
            navigateAuth('register');
          } else if (persisted.isAuthenticated) {
            window.history.replaceState(null, '', '/student/dashboard');
          } else {
            navigateAuth('login');
          }
          window.scrollTo(0, 0);
        }}
      />
    );
  }

  if (!persisted.isAuthenticated) {
    return (
      <AuthPages
        route={authRoute}
        onNavigateRoute={navigateAuth}
        onGoHome={() => navigatePublic('home')}
        onLogin={handleLogin}
        onDemoLogin={handleDemoLogin}
        onRegister={handleRegister}
      />
    );
  }

  return (
    <DashboardLayout
      student={persisted.student}
      activeSection={activeSection}
      onSelectSection={selectSection}
      onBackSection={goBackSection}
      onOpenPublicPage={navigatePublic}
      darkMode={persisted.darkMode}
      onToggleDarkMode={() =>
        setPersisted((prev) => ({ ...prev, darkMode: !prev.darkMode }))
      }
      notifications={persisted.notifications}
      onMarkAllRead={() =>
        setPersisted((prev) => ({
          ...prev,
          notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
        }))
      }
      onLogout={handleLogout}
      onNotify={showToast}
    >
      {toastMessage && (
        <div
          className="position-fixed bottom-0 start-50 translate-middle-x p-3"
          style={{ zIndex: 1080 }}
        >
          <div className="toast show align-items-center text-white bg-primary border-0 shadow-lg">
            <div className="d-flex">
              <div className="toast-body small fw-medium">{toastMessage}</div>
              <button
                type="button"
                className="btn-close btn-close-white me-2 m-auto"
                onClick={() => setToastMessage(null)}
              />
            </div>
          </div>
        </div>
      )}

      {activeSection === 'dashboard' && (
        <OverviewSection
          student={persisted.student}
          applications={persisted.applications}
          onNavigate={selectSection}
          onSelectMentor={(mentor) => {
            setPersisted((prev) => ({
              ...prev,
              student: { ...prev.student, selectedMentorId: mentor.id },
            }));
            showToast(`Selected mentor: ${mentor.name}`);
          }}
          onNotify={showToast}
        />
      )}

      {activeSection === 'my-activity' && (
        <MyActivitySection
          applications={persisted.applications}
          onWithdraw={(id) => {
            setPersisted((prev) => ({
              ...prev,
              applications: prev.applications.filter((a) => a.id !== id),
            }));
            showToast('Removed from My Activity.');
          }}
        />
      )}

      {activeSection === 'leaderboard' && (
        <LeaderboardSection student={persisted.student} />
      )}

      {activeSection === 'events' && (
        <EventsSection
          applications={persisted.applications}
          attendedEventIds={persisted.attendedEventIds}
          selectedEventId={selectedEventId}
          onSelectEventId={setSelectedEventId}
          onRegisterEvent={handleRegisterEvent}
          onMarkAttended={handleMarkAttended}
        />
      )}

      {activeSection === 'college-events' && (
        <EventsSection
          campusOnly
          applications={persisted.applications}
          attendedEventIds={persisted.attendedEventIds}
          selectedEventId={selectedEventId}
          onSelectEventId={setSelectedEventId}
          onRegisterEvent={handleRegisterEvent}
          onMarkAttended={handleMarkAttended}
        />
      )}

      {activeSection === 'resume-builder' && (
        <ResumeBuilderSection student={persisted.student} onNotify={showToast} />
      )}

      {activeSection === 'portfolio-builder' && (
        <PortfolioBuilderSection student={persisted.student} onNotify={showToast} />
      )}

      {activeSection === 'compiler' && <CompilerSection />}

      {activeSection === 'courses' && <CoursesSection onNotify={showToast} />}

      {activeSection === 'higher-education' && (
        <HigherEducationSection onNotify={showToast} />
      )}

      {activeSection === 'appointments' && (
        <AppointmentsSection
          applications={persisted.applications}
          onBookMentor={handleBookMentor}
        />
      )}

      {activeSection === 'my-calendar' && (
        <MyCalendarSection applications={persisted.applications} />
      )}

      {activeSection === 'career-hub' && (
        <JobsSection
          applications={persisted.applications}
          savedJobIds={persisted.savedJobIds}
          onToggleSaveJob={(jobId) =>
            setPersisted((prev) => ({
              ...prev,
              savedJobIds: prev.savedJobIds.includes(jobId)
                ? prev.savedJobIds.filter((id) => id !== jobId)
                : [...prev.savedJobIds, jobId],
            }))
          }
          onApplyJob={handleApplyJob}
        />
      )}

      {activeSection === 'college-career-hub' && (
        <JobsSection
          campusOnly
          applications={persisted.applications}
          savedJobIds={persisted.savedJobIds}
          onToggleSaveJob={(jobId) =>
            setPersisted((prev) => ({
              ...prev,
              savedJobIds: prev.savedJobIds.includes(jobId)
                ? prev.savedJobIds.filter((id) => id !== jobId)
                : [...prev.savedJobIds, jobId],
            }))
          }
          onApplyJob={handleApplyJob}
        />
      )}

      {activeSection === 'entrepreneurship' && (
        <EntrepreneurshipSection onNotify={showToast} />
      )}

      {activeSection === 'membership' && (
        <MembershipSection
          student={persisted.student}
          onUpgradePlan={(plan) => {
            setPersisted((prev) => ({
              ...prev,
              student: { ...prev.student, plan },
            }));
            showToast(`Membership upgraded to ${plan}!`);
          }}
        />
      )}

      {activeSection === 'profile' && (
        <ProfileSection
          student={persisted.student}
          onUpdateProfile={(updated) => {
            setPersisted((prev) => ({ ...prev, student: updated }));
            showToast('Profile saved!');
          }}
        />
      )}
    </DashboardLayout>
  );
};

export default App;
