import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Code2,
  ExternalLink,
  GraduationCap,
  Play,
  Rocket,
  Star,
  Trophy,
} from 'lucide-react';
import { COURSES_DATA, LEADERBOARD_DATA, MENTORS_DATA } from '../data/mockData';
import { ApplicationRecord, MentorItem, StudentProfile } from '../types';

export const MyActivitySection: React.FC<{
  applications: ApplicationRecord[];
  onWithdraw: (id: string) => void;
}> = ({ applications, onWithdraw }) => (
  <div>
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h4 className="mb-1 fw-semibold underline-fade">My Activity</h4>
        <p className="text-muted small mb-0 mt-1">
          Timeline of your applications, registered events, and mentorship appointments
        </p>
      </div>
      <span className="bg-member">{applications.length} Activities</span>
    </div>

    <div className="card mb-0">
      <div className="card-body">
        {applications.length === 0 ? (
          <p className="text-center text-muted py-5 mb-0">No activity recorded yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Category</th>
                  <th>Title</th>
                  <th>Name / Organization</th>
                  <th>Date &amp; Time</th>
                  <th>Status</th>
                  <th>Details</th>
                  <th className="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <span className="badge bg-primary-subtle text-primary">{item.kind}</span>
                    </td>
                    <td className="fw-semibold">{item.title}</td>
                    <td>{item.name}</td>
                    <td className="small text-muted">{item.dateTime}</td>
                    <td>
                      <span className="badge bg-success-subtle text-success">{item.status}</span>
                    </td>
                    <td className="small text-muted">{item.details}</td>
                    <td className="text-end">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onWithdraw(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  </div>
);

export const LeaderboardSection: React.FC<{ student: StudentProfile }> = ({ student }) => (
  <div>
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h4 className="mb-1 fw-semibold underline-fade">Leaderboard</h4>
        <p className="text-muted small mb-0 mt-1">
          Earn Forge points by attending Events, completing Courses, and inviting peers
        </p>
      </div>
      <span className="bg-member">Rank #1 · {student.membershipId}</span>
    </div>

    <div className="card mb-0">
      <div className="card-body">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Rank</th>
                <th>Student</th>
                <th>Membership ID</th>
                <th>Campus &amp; Branch</th>
                <th>Badges</th>
                <th className="text-end">Points</th>
              </tr>
            </thead>
            <tbody>
              {LEADERBOARD_DATA.map((row) => (
                <tr key={row.id} className={row.rank === 1 ? 'table-warning' : ''}>
                  <td className="fw-bold">
                    {row.rank === 1 ? (
                      <span className="d-inline-flex align-items-center gap-1 text-primary">
                        <Trophy size={16} /> #{row.rank}
                      </span>
                    ) : (
                      `#${row.rank}`
                    )}
                  </td>
                  <td className="fw-semibold">{row.name}</td>
                  <td>
                    <span className="bg-member">{row.id}</span>
                  </td>
                  <td className="small text-muted">{row.college}</td>
                  <td>{row.badges} Badges</td>
                  <td className="text-end fw-bold text-primary">{row.points} pts</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);

export const CompilerSection: React.FC = () => {
  const [lang, setLang] = useState<'python' | 'javascript' | 'cpp'>('python');
  const [code, setCode] = useState(
    `# Forge Alumnus Online Compiler\ndef greet(name):\n    return f"Welcome to Forge Code-a-thon, {name}!"\n\nprint(greet("Husail abul aziz"))`
  );
  const [output, setOutput] = useState('Click "Run Code" to execute your snippet.');

  const handleLanguageChange = (next: 'python' | 'javascript' | 'cpp') => {
    setLang(next);
    if (next === 'python') {
      setCode(
        `# Forge Alumnus Online Compiler\ndef greet(name):\n    return f"Welcome to Forge Code-a-thon, {name}!"\n\nprint(greet("Husail abul aziz"))`
      );
    } else if (next === 'javascript') {
      setCode(
        `// Forge Alumnus JS Sandbox\nconst nums = [1, 2, 3, 4];\nconsole.log("Sum:", nums.reduce((a, b) => a + b, 0));`
      );
    } else {
      setCode(
        `// Forge Alumnus C++20 Preview\n#include <iostream>\nint main() {\n  std::cout << "Hello Forge Code-a-thon!" << std::endl;\n  return 0;\n}`
      );
    }
  };

  const runCode = () => {
    if (lang === 'javascript') {
      try {
        const logs: string[] = [];
        const customConsole = { log: (...args: unknown[]) => logs.push(args.join(' ')) };
        const fn = new Function('console', code);
        fn(customConsole);
        setOutput(logs.join('\n') || 'Executed with no console output.');
      } catch (err) {
        setOutput(`Error: ${err instanceof Error ? err.message : String(err)}`);
      }
    } else if (lang === 'python') {
      setOutput('Welcome to Forge Code-a-thon, Husail abul aziz!\n[Executed in 0.04s]');
    } else {
      setOutput('Hello Forge Code-a-thon!\n[Compiled with g++20 · 0 warnings]');
    }
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h4 className="mb-1 fw-semibold underline-fade">Compiler</h4>
          <p className="text-muted small mb-0 mt-1">
            Practice DSA & Code-a-thon problems directly inside Student Hub
          </p>
        </div>
        <div className="d-flex gap-2">
          <select
            className="form-select form-select-sm"
            value={lang}
            onChange={(e) =>
              handleLanguageChange(e.target.value as 'python' | 'javascript' | 'cpp')
            }
          >
            <option value="python">Python 3.11</option>
            <option value="javascript">JavaScript (Live)</option>
            <option value="cpp">C++ 20</option>
          </select>
          <button
            type="button"
            className="btn btn-primary btn-sm d-inline-flex align-items-center gap-1"
            onClick={runCode}
          >
            <Play size={14} /> Run Code
          </button>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-lg-7">
          <div className="card mb-0">
            <div className="card-header d-flex align-items-center gap-2 small fw-semibold">
              <Code2 size={16} className="text-primary" /> Editor ({lang.toUpperCase()})
            </div>
            <div className="card-body p-0">
              <textarea
                className="form-control border-0 font-monospace p-3"
                rows={12}
                style={{ fontSize: 13 }}
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card h-100 mb-0">
            <div className="card-header small fw-semibold">Output Console</div>
            <div className="card-body bg-dark text-light font-monospace small p-3 rounded-bottom">
              <pre className="mb-0 text-white" style={{ whiteSpace: 'pre-wrap' }}>
                {output}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CoursesSection: React.FC<{ onNotify: (msg: string) => void }> = ({ onNotify }) => (
  <div>
    <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
      <div>
        <h4 className="mb-1 fw-semibold underline-fade">Courses</h4>
        <p className="text-muted small mb-0 mt-1">
          51 industry-aligned courses across AIML, DSA, Web Development, and Product
        </p>
      </div>
      <span className="bg-member">51 Available Courses</span>
    </div>

    <div className="row g-3">
      {COURSES_DATA.map((crs) => (
        <div key={crs.id} className="col-md-6 col-xl-3">
          <div className="card custom-card h-100 mb-0">
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <span className="bg-member mb-2">{crs.category}</span>
                <h6 className="fw-semibold mb-1">{crs.title}</h6>
                <div className="small text-muted mb-2">
                  By {crs.instructor} · {crs.duration}
                </div>
                <p className="small text-muted mb-3">{crs.description}</p>
              </div>
              <div>
                <div className="d-flex justify-content-between small mb-1">
                  <span>Progress</span>
                  <span className="fw-semibold">{crs.progress}%</span>
                </div>
                <div className="progress mb-3" style={{ height: 6 }}>
                  <div
                    className="progress-bar"
                    style={{ width: `${crs.progress}%`, backgroundColor: '#023363' }}
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm w-100"
                  onClick={() => onNotify(`Resumed "${crs.title}"`)}
                >
                  Continue Learning
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const HigherEducationSection: React.FC<{ onNotify: (msg: string) => void }> = ({
  onNotify,
}) => (
  <div>
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h4 className="mb-1 fw-semibold underline-fade">Higher Education</h4>
        <p className="text-muted small mb-0 mt-1">
          MS/MBA university shortlisting, GRE/IELTS prep, and global merit scholarships
        </p>
      </div>
      <span className="bg-member">80+ University Guides</span>
    </div>

    <div className="row g-4">
      {[
        {
          title: 'MS in Artificial Intelligence & Data Science (USA / EU)',
          meta: 'Fall 2027 Deadlines · GRE Optional Tracks',
          desc: 'Complete SOP checklist, LOR templates, and top 40 funded research universities.',
        },
        {
          title: 'GATE & M.Tech Fellowship Roadmap (IITs / IIITs)',
          meta: 'CS & DA Paper Strategy · Stipend INR 12,400/mo',
          desc: 'Topic-wise weightage, mock test schedule, and PSU recruitment calendar.',
        },
        {
          title: 'Global Merit Scholarships Directory',
          meta: 'Fulbright, DAAD, Erasmus+, JN Tata Endowment',
          desc: 'Eligibility filters, tuition waiver checklists, and alumni scholar mentorship.',
        },
      ].map((item) => (
        <div key={item.title} className="col-md-4">
          <div className="card custom-card h-100 mb-0">
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <GraduationCap size={26} className="text-primary mb-2" />
                <h6 className="fw-semibold mb-1">{item.title}</h6>
                <div className="small text-primary mb-2">{item.meta}</div>
                <p className="small text-muted mb-3">{item.desc}</p>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm w-100 d-inline-flex align-items-center justify-content-center gap-1"
                onClick={() => onNotify(`Opened ${item.title}`)}
              >
                Explore Guide <ExternalLink size={13} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const AppointmentsSection: React.FC<{
  applications: ApplicationRecord[];
  onBookMentor: (mentor: MentorItem, topic: string) => void;
}> = ({ applications, onBookMentor }) => {
  const [bookingMentor, setBookingMentor] = useState<MentorItem | null>(null);
  const [topic, setTopic] = useState('');

  const isBooked = (id: string) =>
    applications.some((a) => a.kind === 'Mentorship' && a.targetId === id);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="mb-1 fw-semibold underline-fade">Appointments & Advisors</h4>
          <p className="text-muted small mb-0 mt-1">
            Schedule 1:1 appointments with 115+ Forge Advisors and Industry Mentors
          </p>
        </div>
        <span className="bg-member">115 Advisors</span>
      </div>

      <div className="row g-4">
        {MENTORS_DATA.map((m) => {
          const booked = isBooked(m.id);
          return (
            <div key={m.id} className="col-md-6 col-xl-3">
              <div className="card custom-card h-100 text-center mb-0">
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <div className="mentor-image d-flex align-items-center justify-content-center fw-bold fs-2 text-primary mb-3">
                      {m.initials}
                    </div>
                    <h6 className="fw-semibold mb-1">{m.name}</h6>
                    <div className="small text-primary fw-medium">{m.role}</div>
                    <div className="small text-muted mb-2">{m.company}</div>
                    <div className="small mb-2 d-inline-flex align-items-center gap-1">
                      <Star size={14} fill="#ffd701" color="#ffd701" /> {m.rating} · {m.nextSlot}
                    </div>
                    <p className="small text-muted">{m.bio}</p>
                  </div>
                  {booked ? (
                    <button type="button" className="btn btn-done btn-sm w-100" disabled>
                      <CheckCircle2 size={14} className="me-1" /> Appointment Booked
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm w-100"
                      onClick={() => {
                        setBookingMentor(m);
                        setTopic(m.topics[0]);
                      }}
                    >
                      Book Appointment
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {bookingMentor && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.48)' }}
          tabIndex={-1}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-semibold">
                  Book Appointment: {bookingMentor.name}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setBookingMentor(null)}
                />
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onBookMentor(bookingMentor, topic);
                  setBookingMentor(null);
                }}
              >
                <div className="modal-body">
                  <label className="form-label small fw-medium">Discussion Topic</label>
                  <select
                    className="form-select"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    {bookingMentor.topics.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setBookingMentor(null)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm">
                    Confirm Slot
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const MyCalendarSection: React.FC<{ applications: ApplicationRecord[] }> = ({
  applications,
}) => (
  <div>
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h4 className="mb-1 fw-semibold underline-fade">My Calendar</h4>
        <p className="text-muted small mb-0 mt-1">
          Upcoming Events, Workshops, and Mentorship Appointments
        </p>
      </div>
      <span className="bg-member">Nov – Dec 2026</span>
    </div>

    <div className="row g-3">
      {applications.map((item) => (
        <div key={item.id} className="col-md-4">
          <div className="card custom-card mb-0 h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="bg-member">{item.kind}</span>
                <Calendar size={16} className="text-primary" />
              </div>
              <h6 className="fw-semibold mb-1">{item.title}</h6>
              <div className="small text-muted mb-2">{item.dateTime}</div>
              <div className="small text-primary fw-medium">{item.details}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const EntrepreneurshipSection: React.FC<{ onNotify: (msg: string) => void }> = ({
  onNotify,
}) => (
  <div>
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h4 className="mb-1 fw-semibold underline-fade">Entrepreneurship & Start-Up Cell</h4>
        <p className="text-muted small mb-0 mt-1">
          Build your startup from campus Ideathon to seed incubation
        </p>
      </div>
      <span className="bg-member">Student Founder Track</span>
    </div>

    <div className="row g-4">
      {[
        {
          title: 'Campus Start-Up Incubation Cohort',
          desc: '8-week guided program to validate your problem, ship an MVP, and pitch angel investors.',
          badge: 'Applications Open',
        },
        {
          title: 'Pitch Deck & Lean Canvas Toolkit',
          desc: 'Download investor-tested pitch templates, TAM/SAM calculators, and founder legal checklists.',
          badge: '12 Templates',
        },
        {
          title: 'Founder Office Hours',
          desc: 'Get direct feedback on product strategy and early user growth from Forge startup founders.',
          badge: 'Weekly Live',
        },
      ].map((card) => (
        <div key={card.title} className="col-md-4">
          <div className="card custom-card h-100 mb-0">
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Rocket size={24} className="text-primary" />
                  <span className="bg-member">{card.badge}</span>
                </div>
                <h6 className="fw-semibold mb-2">{card.title}</h6>
                <p className="small text-muted mb-3">{card.desc}</p>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm w-100"
                onClick={() => onNotify(`Opened ${card.title}`)}
              >
                Explore Program
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
