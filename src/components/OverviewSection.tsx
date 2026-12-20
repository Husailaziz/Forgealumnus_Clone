import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Copy,
  Handshake,
  Search,
  Settings,
  Star,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import { DASHBOARD_COUNTERS, MENTORS_DATA } from '../data/mockData';
import { ApplicationRecord, DashboardSection, MentorItem, StudentProfile } from '../types';

interface OverviewSectionProps {
  student: StudentProfile;
  applications: ApplicationRecord[];
  onNavigate: (section: DashboardSection) => void;
  onSelectMentor: (mentor: MentorItem) => void;
  onNotify: (msg: string) => void;
}

type ImportantTab = 'todays' | 'all' | 'events';

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  student,
  applications,
  onNavigate,
  onSelectMentor,
  onNotify,
}) => {
  const [activeTab, setActiveTab] = useState<ImportantTab>('todays');
  const [tableSearch, setTableSearch] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const [mentorModalOpen, setMentorModalOpen] = useState(false);

  const selectedMentor = MENTORS_DATA.find((m) => m.id === student.selectedMentorId) || null;

  // Profile completion calculation (defaults to 100% when filled as in screenshot)
  const completionPct = useMemo(() => {
    const checks = [
      Boolean(student.firstName),
      Boolean(student.email),
      Boolean(student.phone),
      Boolean(student.college),
      Boolean(student.branch),
      student.skills.length > 0,
      Boolean(student.bio),
      Boolean(student.resumeName),
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [student]);

  // Build segmented gauge ticks (24 ticks around ~270 deg arc matching screenshot)
  const totalSegments = 24;
  const filledSegments = Math.round((completionPct / 100) * totalSegments);
  const segments = Array.from({ length: totalSegments }, (_, i) => {
    const angleDeg = -215 + (i * 250) / (totalSegments - 1);
    const rad = (angleDeg * Math.PI) / 180;
    const r1 = 42;
    const r2 = 54;
    return {
      x1: 64 + r1 * Math.cos(rad),
      y1: 64 + r1 * Math.sin(rad),
      x2: 64 + r2 * Math.cos(rad),
      y2: 64 + r2 * Math.sin(rad),
      active: i < filledSegments,
    };
  });

  const tableRows = useMemo(() => {
    let base: ApplicationRecord[] = [];
    if (activeTab === 'todays') {
      base = applications.filter((a) => a.dateTime.toLowerCase().includes('today'));
    } else if (activeTab === 'all') {
      base = applications.filter((a) => a.kind === 'Mentorship');
    } else {
      base = applications.filter((a) => a.kind === 'Event');
    }

    const q = tableSearch.trim().toLowerCase();
    const filtered = base.filter(
      (r) =>
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        r.details.toLowerCase().includes(q)
    );

    return sortAsc ? filtered : [...filtered].reverse();
  }, [activeTab, applications, tableSearch, sortAsc]);

  const statCards: {
    label: string;
    value: number;
    icon: React.ReactNode;
    target: DashboardSection;
  }[] = [
    {
      label: 'Courses',
      value: DASHBOARD_COUNTERS.courses,
      icon: <BookOpen size={18} />,
      target: 'courses',
    },
    {
      label: 'Events',
      value: DASHBOARD_COUNTERS.events,
      icon: <Calendar size={18} />,
      target: 'events',
    },
    {
      label: 'Career Opportunities',
      value: DASHBOARD_COUNTERS.careerOpportunities,
      icon: <TrendingUp size={18} />,
      target: 'career-hub',
    },
    {
      label: 'Associates',
      value: DASHBOARD_COUNTERS.associates,
      icon: <Handshake size={18} />,
      target: 'college-career-hub',
    },
    {
      label: 'Ambassador',
      value: DASHBOARD_COUNTERS.ambassador,
      icon: <Star size={18} />,
      target: 'leaderboard',
    },
    {
      label: 'Advisor',
      value: DASHBOARD_COUNTERS.advisor,
      icon: <UserCheck size={18} />,
      target: 'appointments',
    },
  ];

  return (
    <div className="row g-4">
      {/* Left Column matching screenshot */}
      <div className="col-xl-4">
        {/* Mentor Card */}
        <div className="card custom-card">
          <div className="card-body text-center py-4">
            <div className="mentor-hero-ring mb-3">
              <div className="mentor-hero-inner">
                {selectedMentor ? (
                  <span className="text-white fw-bold fs-1">{selectedMentor.initials}</span>
                ) : (
                  <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
                    {/* Lightbulb */}
                    <circle cx="60" cy="24" r="11" fill="#fff3cd" />
                    <path d="M55 34h10v5H55z" fill="#023363" />
                    <path
                      d="M60 8v4M43 16l3 3M77 16l-3 3"
                      stroke="#ffd701"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    {/* Three mentor silhouettes */}
                    <circle cx="34" cy="64" r="10" fill="#1e293b" />
                    <path d="M18 96c0-10 8-16 16-16s16 6 16 16" fill="#0f172a" />
                    <circle cx="86" cy="64" r="10" fill="#1e293b" />
                    <path d="M70 96c0-10 8-16 16-16s16 6 16 16" fill="#0f172a" />
                    <circle cx="60" cy="56" r="13" fill="#0f172a" />
                    <path d="M38 100c0-14 10-22 22-22s22 8 22 22" fill="#023363" />
                    <path d="M55 78l5 12 5-12z" fill="#ffffff" />
                    <path d="M58 80h4l1 14-3 3-3-3z" fill="#ffd701" />
                  </svg>
                )}
              </div>
            </div>

            <h5 className="fw-medium mb-1">
              {selectedMentor ? selectedMentor.name : 'Name'}
            </h5>
            {selectedMentor && (
              <p className="text-muted small mb-2">
                {selectedMentor.role} · {selectedMentor.company}
              </p>
            )}
            <button
              type="button"
              className="btn btn-primary px-4 mt-2"
              onClick={() => setMentorModalOpen(true)}
            >
              {selectedMentor ? 'Change Mentor' : 'Select Mentor'}
            </button>
          </div>
        </div>

        {/* Profile Completion Card */}
        <div className="card custom-card">
          <div className="card-body">
            <h6 className="fw-semibold underline-fade mb-3">Profile Completion</h6>

            <div className="row align-items-center g-2">
              <div className="col-7">
                <div className="small text-muted mb-1">Your profile is</div>
                <h3 className="fw-bold mb-3 lh-sm" style={{ fontSize: 22 }}>
                  {completionPct}% <br /> Complete
                </h3>
                <button
                  type="button"
                  className="btn btn-primary btn-sm d-inline-flex align-items-center gap-1"
                  onClick={() => onNavigate('profile')}
                >
                  Complete Profile <ArrowRight size={14} />
                </button>
              </div>

              <div className="col-5 text-center">
                <svg viewBox="0 0 128 128" width="118" height="118" className="mx-auto">
                  {segments.map((seg, i) => (
                    <line
                      key={i}
                      x1={seg.x1}
                      y1={seg.y1}
                      x2={seg.x2}
                      y2={seg.y2}
                      stroke={seg.active ? '#f0c419' : '#e2e8f0'}
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                  ))}
                  <text
                    x="64"
                    y="102"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                    fill="#74788d"
                  >
                    {completionPct}%
                  </text>
                </svg>
                <div className="small text-muted" style={{ marginTop: -8 }}>
                  Profile Completion
                </div>
              </div>
            </div>

            <p className="small text-muted mt-3 mb-0">
              Update your profile to improve visibility and opportunities.
            </p>
          </div>
        </div>

        {/* Invite Your Friends Card */}
        <div className="card custom-card mb-0">
          <div className="card-body">
            <h6 className="fw-semibold underline-fade mb-3">Invite Your Friends to</h6>
            <p className="small text-muted mb-3">
              Share your Forge Alumnus referral code{' '}
              <strong className="text-primary">{student.membershipId}</strong> with classmates
              to unlock campus rewards and leaderboard points.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm w-100 d-inline-flex align-items-center justify-content-center gap-2"
              onClick={() => {
                navigator.clipboard
                  ?.writeText(`https://forgealumnus.com/student/register?ref=${student.membershipId}`)
                  .catch(() => {});
                onNotify('Invite link copied to clipboard!');
              }}
            >
              <Copy size={14} /> Copy Invite Link
            </button>
          </div>
        </div>
      </div>

      {/* Right Column matching screenshot */}
      <div className="col-xl-8">
        {/* Student Identity Strip Card */}
        <div className="card mb-3">
          <div className="card-body py-3 px-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
              <div className="d-flex align-items-center gap-3">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{
                    width: 44,
                    height: 44,
                    backgroundColor: '#000000',
                    color: '#ffffff',
                    fontWeight: 600,
                  }}
                >
                  {student.firstName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="fw-semibold" style={{ fontSize: 15 }}>
                    {student.firstName} {student.lastName}
                  </div>
                  <div className="d-flex flex-wrap align-items-center gap-2 mt-1">
                    <span className="bg-member">{student.membershipId}</span>
                    <span className="small text-muted">
                      {student.branch} {student.yearLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="d-flex align-items-center gap-2">
                <button
                  type="button"
                  className="btn btn-primary btn-sm px-3"
                  onClick={() => onNavigate('membership')}
                >
                  Upgrade
                </button>
                <button
                  type="button"
                  className="btn btn-light btn-sm border d-inline-flex align-items-center gap-1"
                  onClick={() => onNavigate('profile')}
                >
                  <Settings size={14} /> Setting
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 6 KPI Stat Cards (3x2 grid) */}
        <div className="row g-3 mb-3">
          {statCards.map((stat) => (
            <div key={stat.label} className="col-sm-6 col-md-4">
              <div
                className="card custom-card h-100 mb-0"
                role="button"
                onClick={() => onNavigate(stat.target)}
              >
                <div className="card-body d-flex align-items-center justify-content-between py-3 px-4">
                  <div>
                    <div className="small text-muted mb-2">{stat.label}</div>
                    <h4 className="mb-0 fw-semibold">{stat.value}</h4>
                  </div>
                  <div className="stat-icon-circle">{stat.icon}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Important Dates Card */}
        <div className="card mb-0">
          <div className="card-body p-4">
            <h5 className="fw-semibold underline-fade mb-3">Important Dates</h5>

            <div className="important-tabs mb-3">
              <button
                type="button"
                className={`important-tab-btn ${activeTab === 'todays' ? 'active' : ''}`}
                onClick={() => setActiveTab('todays')}
              >
                Todays Appointments
              </button>
              <button
                type="button"
                className={`important-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All Appointments
              </button>
              <button
                type="button"
                className={`important-tab-btn ${activeTab === 'events' ? 'active' : ''}`}
                onClick={() => setActiveTab('events')}
              >
                Registered Events
              </button>
            </div>

            <div className="d-flex flex-column flex-sm-row justify-content-sm-end align-items-stretch align-items-sm-center gap-2 mb-3">
              <label htmlFor="importantSearch" className="small text-muted mb-0">
                Search:
              </label>
              <div className="position-relative" style={{ minWidth: 200 }}>
                <input
                  id="importantSearch"
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Filter rows..."
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="table-responsive">
              <table className="table align-middle mb-2">
                <thead className="table-light">
                  <tr
                    className="small"
                    role="button"
                    onClick={() => setSortAsc(!sortAsc)}
                    title="Click to sort"
                  >
                    <th>S.No</th>
                    <th>Image</th>
                    <th>Title</th>
                    <th>Name</th>
                    <th>Date &amp; Time</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {tableRows.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center text-muted py-4 small">
                        No data available in table
                      </td>
                    </tr>
                  ) : (
                    tableRows.map((row, index) => (
                      <tr key={row.id} className="small">
                        <td>{index + 1}</td>
                        <td>
                          <div
                            className="rounded-circle avatar-title"
                            style={{ width: 32, height: 32, fontSize: 11 }}
                          >
                            {row.name.slice(0, 2).toUpperCase()}
                          </div>
                        </td>
                        <td className="fw-medium">{row.title}</td>
                        <td>{row.name}</td>
                        <td className="text-muted">{row.dateTime}</td>
                        <td>
                          <span className="badge bg-primary-subtle text-primary">
                            {row.details}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="d-flex flex-wrap justify-content-between align-items-center pt-2 gap-2">
              <div className="small text-muted">
                Showing {tableRows.length === 0 ? 0 : 1} to {tableRows.length} of{' '}
                {tableRows.length} entries
              </div>
              <div className="btn-group btn-group-sm">
                <button type="button" className="btn btn-light border" disabled>
                  Previous
                </button>
                <button type="button" className="btn btn-light border" disabled>
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mentor Picker Modal */}
      {mentorModalOpen && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.48)' }}
          tabIndex={-1}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-semibold">Select Your Mentor</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setMentorModalOpen(false)}
                />
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  {MENTORS_DATA.map((m) => (
                    <div key={m.id} className="col-md-6">
                      <div className="border rounded-3 p-3 h-100 d-flex flex-column justify-content-between">
                        <div className="d-flex align-items-center gap-3 mb-2">
                          <div
                            className="rounded-circle avatar-title flex-shrink-0"
                            style={{ width: 46, height: 46 }}
                          >
                            {m.initials}
                          </div>
                          <div>
                            <div className="fw-semibold">{m.name}</div>
                            <div className="small text-muted">
                              {m.role} · {m.company}
                            </div>
                          </div>
                        </div>
                        <p className="small text-muted mb-3">{m.bio}</p>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm w-100"
                          onClick={() => {
                            onSelectMentor(m);
                            setMentorModalOpen(false);
                          }}
                        >
                          Select {m.name}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
