import React, { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  Code2,
  Download,
  Eye,
  FileText,
  FolderGit2,
  GraduationCap,
  Pencil,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import { StudentProfile } from '../types';

interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  duration: string;
  score: string;
  coursework: string;
}

interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  bullets: string;
}

interface ProjectEntry {
  id: string;
  name: string;
  techStack: string;
  link: string;
  bullets: string;
}

interface AchievementEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

interface ResumeData {
  template: 'classic' | 'modern';
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
  summary: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: {
    languages: string;
    frameworks: string;
    tools: string;
  };
  achievements: AchievementEntry[];
}

type EditorTab = 'personal' | 'education' | 'experience' | 'projects' | 'skills' | 'achievements';

const RESUME_STORAGE_KEY = 'forge_resume_builder_v1';

function createInitialResume(student: StudentProfile): ResumeData {
  return {
    template: 'modern',
    fullName: `${student.firstName} ${student.lastName}`.trim(),
    headline: `${student.degree} ${student.branch} (${student.yearLabel}) · AI & Full-Stack Enthusiast`,
    email: student.email,
    phone: `+91 ${student.phone}`,
    location: 'Hyderabad, India',
    linkedin: student.linkedinUrl.replace(/^https?:\/\//, ''),
    github: student.githubUrl.replace(/^https?:\/\//, ''),
    portfolio: `forgealumnus.com/u/${student.membershipId.toLowerCase()}`,
    summary: student.bio,
    education: [
      {
        id: 'edu-1',
        school: student.college,
        degree: `${student.degree} in ${student.branch}`,
        duration: `2025 – ${student.graduationYear}`,
        score: '9.1 / 10.0 CGPA',
        coursework: 'Data Structures, Python Programming, Linear Algebra, Machine Learning Foundations',
      },
    ],
    experience: [
      {
        id: 'exp-1',
        role: 'Student AI & Frontend Contributor',
        company: 'Forge Alumnus Campus Innovation Cell',
        location: 'Hyderabad',
        duration: 'Aug 2026 – Present',
        bullets:
          'Built responsive React & TypeScript interfaces for campus event discovery and student mentorship tracking.\nCollaborated with 4 peers during Forge Innovation Sprint to prototype an AI study-roadmap assistant.',
      },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'AI Campus Career Assistant',
        techStack: 'React, TypeScript, Python, FastAPI',
        link: 'github.com/forge-student/campus-ai',
        bullets:
          'Engineered an interactive career discovery dashboard matching students with internships and hackathons.\nImplemented automated resume parsing and skill-gap recommendations with clean Bootstrap UI.',
      },
      {
        id: 'proj-2',
        name: 'Smart Code-a-thon Practice Tracker',
        techStack: 'C++, Python, SQLite',
        link: 'github.com/forge-student/dsa-tracker',
        bullets:
          'Designed a DSA problem tracker categorizing 120+ coding challenges by pattern and time complexity.',
      },
    ],
    skills: {
      languages: 'Python, C++, TypeScript, JavaScript, SQL',
      frameworks: 'React, Bootstrap 5, FastAPI, PyTorch',
      tools: 'Git, GitHub, VS Code, Docker, Figma',
    },
    achievements: [
      {
        id: 'ach-1',
        title: 'Top Rank #1 — Forge Alumnus Campus Leaderboard',
        issuer: 'Forge Alumnus Services',
        date: 'Nov 2026',
      },
      {
        id: 'ach-2',
        title: 'Participant — Game Dev & Interactive AI Workshop',
        issuer: 'Forge Engineering Mentors',
        date: 'Nov 2026',
      },
    ],
  };
}

function splitBullets(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);
}

export const ResumeBuilderSection: React.FC<{
  student: StudentProfile;
  onNotify: (msg: string) => void;
}> = ({ student, onNotify }) => {
  const [resume, setResume] = useState<ResumeData>(() => {
    try {
      const raw = localStorage.getItem(RESUME_STORAGE_KEY);
      if (raw) return JSON.parse(raw) as ResumeData;
    } catch {
      // Fall back to default resume seeded from student profile
    }
    return createInitialResume(student);
  });

  const [activeTab, setActiveTab] = useState<EditorTab>('personal');
  const [mobilePane, setMobilePane] = useState<'edit' | 'preview'>('edit');

  useEffect(() => {
    try {
      localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resume));
    } catch {
      // Ignore storage quota errors
    }
  }, [resume]);

  const handleAutoSummary = () => {
    const primaryEdu = resume.education[0];
    const topSkills = [resume.skills.languages, resume.skills.frameworks]
      .filter(Boolean)
      .join(', ');
    const generated = `${primaryEdu ? `${primaryEdu.degree} student at ${primaryEdu.school}` : 'Motivated undergraduate'} with hands-on experience in ${topSkills || 'software engineering and AI'}. Delivered ${resume.projects.length} technical project${resume.projects.length === 1 ? '' : 's'} and actively collaborates in hackathons, workshops, and industry mentorship programs.`;
    setResume((prev) => ({ ...prev, summary: generated }));
    onNotify('Professional summary auto-generated from your details!');
  };

  const handleExportHtml = () => {
    const sheet = document.getElementById('resume-print-sheet');
    if (!sheet) return;
    const htmlDoc = `<!doctype html><html><head><meta charset="utf-8"><title>${resume.fullName} - Resume</title><style>body{font-family:Georgia,serif;color:#1e293b;max-width:820px;margin:24px auto;padding:0 20px;line-height:1.48}h2,h3,h4{margin:0}ul{margin:4px 0 8px 18px;padding:0}.resume-section-heading{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#023363;border-bottom:1.5px solid #023363;padding-bottom:3px;margin:14px 0 8px}</style></head><body>${sheet.innerHTML}</body></html>`;
    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resume.fullName.replace(/\s+/g, '_') || 'Student'}_Resume.html`;
    link.click();
    URL.revokeObjectURL(url);
    onNotify('Resume downloaded!');
  };

  const handleReset = () => {
    const fresh = createInitialResume(student);
    setResume(fresh);
    onNotify('Resume reset to your student profile defaults.');
  };

  const editorTabs: { id: EditorTab; label: string; icon: React.ReactNode }[] = [
    { id: 'personal', label: 'Personal', icon: <User size={14} /> },
    { id: 'education', label: 'Education', icon: <GraduationCap size={14} /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase size={14} /> },
    { id: 'projects', label: 'Projects', icon: <FolderGit2 size={14} /> },
    { id: 'skills', label: 'Skills', icon: <Code2 size={14} /> },
    { id: 'achievements', label: 'Awards', icon: <Award size={14} /> },
  ];

  const completionMetrics = [
    Boolean(resume.fullName.trim() && resume.email.trim()),
    Boolean(resume.summary.trim()),
    resume.education.length > 0,
    resume.projects.length > 0 || resume.experience.length > 0,
    Boolean(resume.skills.languages.trim()),
  ];
  const resumeScore = Math.round(
    (completionMetrics.filter(Boolean).length / completionMetrics.length) * 100
  );

  return (
    <div>
      {/* Top Header & Actions (hidden during print) */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3 no-print">
        <div>
          <h4 className="mb-1 fw-semibold underline-fade">Resume Builder</h4>
          <p className="text-muted small mb-0 mt-1">
            Enter your details below — your ATS-ready resume updates automatically in real time
          </p>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2">
          <span className="bg-member">ATS Readiness: {resumeScore}%</span>

          <select
            className="form-select form-select-sm"
            style={{ width: 'auto' }}
            value={resume.template}
            onChange={(e) =>
              setResume({ ...resume, template: e.target.value as 'classic' | 'modern' })
            }
            aria-label="Select resume template"
          >
            <option value="modern">Forge Modern Template</option>
            <option value="classic">Classic ATS Template</option>
          </select>

          <button
            type="button"
            className="btn btn-secondary btn-sm d-inline-flex align-items-center gap-1"
            onClick={handleExportHtml}
          >
            <Download size={14} /> Download
          </button>

          <button
            type="button"
            className="btn btn-primary btn-sm d-inline-flex align-items-center gap-1"
            onClick={() => window.print()}
          >
            <Printer size={14} /> Print / Save PDF
          </button>

          <button
            type="button"
            className="btn btn-light btn-sm border"
            onClick={handleReset}
            title="Reset sample data"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Mobile Edit / Preview Switcher */}
      <div className="d-lg-none mb-3 no-print">
        <div className="important-tabs">
          <button
            type="button"
            className={`important-tab-btn d-inline-flex align-items-center gap-1 ${
              mobilePane === 'edit' ? 'active' : ''
            }`}
            onClick={() => setMobilePane('edit')}
          >
            <Pencil size={14} /> Edit Details
          </button>
          <button
            type="button"
            className={`important-tab-btn d-inline-flex align-items-center gap-1 ${
              mobilePane === 'preview' ? 'active' : ''
            }`}
            onClick={() => setMobilePane('preview')}
          >
            <Eye size={14} /> Live Resume Preview
          </button>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Editor Panel */}
        <div
          className={`col-lg-5 no-print ${
            mobilePane === 'preview' ? 'd-none d-lg-block' : ''
          }`}
        >
          <div className="card mb-0">
            <div className="card-header bg-transparent border-bottom pb-2">
              <div className="d-flex flex-wrap gap-1">
                {editorTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`btn btn-sm d-inline-flex align-items-center gap-1 ${
                      activeTab === tab.id ? 'btn-primary' : 'btn-light border'
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.icon} {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="card-body">
              {activeTab === 'personal' && (
                <div className="vstack gap-3">
                  <div className="row g-2">
                    <div className="col-sm-6">
                      <label className="form-label small fw-medium">Full Name</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={resume.fullName}
                        onChange={(e) => setResume({ ...resume, fullName: e.target.value })}
                        placeholder="e.g. Husail abul aziz"
                      />
                    </div>
                    <div className="col-sm-6">
                      <label className="form-label small fw-medium">Location</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={resume.location}
                        onChange={(e) => setResume({ ...resume, location: e.target.value })}
                        placeholder="City, Country"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label small fw-medium">Headline / Target Role</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      value={resume.headline}
                      onChange={(e) => setResume({ ...resume, headline: e.target.value })}
                      placeholder="B.Tech AIML Student | Full-Stack Developer"
                    />
                  </div>

                  <div className="row g-2">
                    <div className="col-sm-6">
                      <label className="form-label small fw-medium">Email</label>
                      <input
                        type="email"
                        className="form-control form-control-sm"
                        value={resume.email}
                        onChange={(e) => setResume({ ...resume, email: e.target.value })}
                      />
                    </div>
                    <div className="col-sm-6">
                      <label className="form-label small fw-medium">Phone</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={resume.phone}
                        onChange={(e) => setResume({ ...resume, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="row g-2">
                    <div className="col-sm-4">
                      <label className="form-label small fw-medium">LinkedIn</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={resume.linkedin}
                        onChange={(e) => setResume({ ...resume, linkedin: e.target.value })}
                        placeholder="linkedin.com/in/..."
                      />
                    </div>
                    <div className="col-sm-4">
                      <label className="form-label small fw-medium">GitHub</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={resume.github}
                        onChange={(e) => setResume({ ...resume, github: e.target.value })}
                        placeholder="github.com/..."
                      />
                    </div>
                    <div className="col-sm-4">
                      <label className="form-label small fw-medium">Portfolio</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={resume.portfolio}
                        onChange={(e) => setResume({ ...resume, portfolio: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <label className="form-label small fw-medium mb-0">
                        Professional Summary
                      </label>
                      <button
                        type="button"
                        className="btn btn-gold btn-sm py-0 px-2 d-inline-flex align-items-center gap-1"
                        style={{ fontSize: 11 }}
                        onClick={handleAutoSummary}
                      >
                        <Sparkles size={12} /> Auto-Generate
                      </button>
                    </div>
                    <textarea
                      className="form-control form-control-sm"
                      rows={4}
                      value={resume.summary}
                      onChange={(e) => setResume({ ...resume, summary: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {activeTab === 'education' && (
                <div className="vstack gap-3">
                  {resume.education.map((edu, idx) => (
                    <div key={edu.id} className="p-3 rounded border bg-light vstack gap-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="small fw-semibold text-primary">
                          Education #{idx + 1}
                        </span>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger py-0 px-1"
                          onClick={() =>
                            setResume({
                              ...resume,
                              education: resume.education.filter((e) => e.id !== edu.id),
                            })
                          }
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="College / University Name"
                        value={edu.school}
                        onChange={(e) =>
                          setResume({
                            ...resume,
                            education: resume.education.map((item) =>
                              item.id === edu.id ? { ...item, school: e.target.value } : item
                            ),
                          })
                        }
                      />
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Degree & Branch"
                        value={edu.degree}
                        onChange={(e) =>
                          setResume({
                            ...resume,
                            education: resume.education.map((item) =>
                              item.id === edu.id ? { ...item, degree: e.target.value } : item
                            ),
                          })
                        }
                      />
                      <div className="row g-2">
                        <div className="col-6">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Duration (e.g. 2025 - 2029)"
                            value={edu.duration}
                            onChange={(e) =>
                              setResume({
                                ...resume,
                                education: resume.education.map((item) =>
                                  item.id === edu.id
                                    ? { ...item, duration: e.target.value }
                                    : item
                                ),
                              })
                            }
                          />
                        </div>
                        <div className="col-6">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="CGPA / Percentage"
                            value={edu.score}
                            onChange={(e) =>
                              setResume({
                                ...resume,
                                education: resume.education.map((item) =>
                                  item.id === edu.id ? { ...item, score: e.target.value } : item
                                ),
                              })
                            }
                          />
                        </div>
                      </div>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Relevant Coursework"
                        value={edu.coursework}
                        onChange={(e) =>
                          setResume({
                            ...resume,
                            education: resume.education.map((item) =>
                              item.id === edu.id
                                ? { ...item, coursework: e.target.value }
                                : item
                            ),
                          })
                        }
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    className="btn btn-primary btn-sm d-inline-flex align-items-center justify-content-center gap-1"
                    onClick={() =>
                      setResume({
                        ...resume,
                        education: [
                          ...resume.education,
                          {
                            id: `edu-${Date.now()}`,
                            school: '',
                            degree: '',
                            duration: '',
                            score: '',
                            coursework: '',
                          },
                        ],
                      })
                    }
                  >
                    <Plus size={14} /> Add Education
                  </button>
                </div>
              )}

              {activeTab === 'experience' && (
                <div className="vstack gap-3">
                  {resume.experience.map((exp, idx) => (
                    <div key={exp.id} className="p-3 rounded border bg-light vstack gap-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="small fw-semibold text-primary">
                          Experience #{idx + 1}
                        </span>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger py-0 px-1"
                          onClick={() =>
                            setResume({
                              ...resume,
                              experience: resume.experience.filter((e) => e.id !== exp.id),
                            })
                          }
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <div className="row g-2">
                        <div className="col-sm-6">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Role / Title"
                            value={exp.role}
                            onChange={(e) =>
                              setResume({
                                ...resume,
                                experience: resume.experience.map((item) =>
                                  item.id === exp.id ? { ...item, role: e.target.value } : item
                                ),
                              })
                            }
                          />
                        </div>
                        <div className="col-sm-6">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Company / Organization"
                            value={exp.company}
                            onChange={(e) =>
                              setResume({
                                ...resume,
                                experience: resume.experience.map((item) =>
                                  item.id === exp.id
                                    ? { ...item, company: e.target.value }
                                    : item
                                ),
                              })
                            }
                          />
                        </div>
                      </div>
                      <div className="row g-2">
                        <div className="col-6">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Location"
                            value={exp.location}
                            onChange={(e) =>
                              setResume({
                                ...resume,
                                experience: resume.experience.map((item) =>
                                  item.id === exp.id
                                    ? { ...item, location: e.target.value }
                                    : item
                                ),
                              })
                            }
                          />
                        </div>
                        <div className="col-6">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Duration"
                            value={exp.duration}
                            onChange={(e) =>
                              setResume({
                                ...resume,
                                experience: resume.experience.map((item) =>
                                  item.id === exp.id
                                    ? { ...item, duration: e.target.value }
                                    : item
                                ),
                              })
                            }
                          />
                        </div>
                      </div>
                      <textarea
                        className="form-control form-control-sm"
                        rows={3}
                        placeholder="Impact bullet points (one per line)"
                        value={exp.bullets}
                        onChange={(e) =>
                          setResume({
                            ...resume,
                            experience: resume.experience.map((item) =>
                              item.id === exp.id ? { ...item, bullets: e.target.value } : item
                            ),
                          })
                        }
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    className="btn btn-primary btn-sm d-inline-flex align-items-center justify-content-center gap-1"
                    onClick={() =>
                      setResume({
                        ...resume,
                        experience: [
                          ...resume.experience,
                          {
                            id: `exp-${Date.now()}`,
                            role: '',
                            company: '',
                            location: '',
                            duration: '',
                            bullets: '',
                          },
                        ],
                      })
                    }
                  >
                    <Plus size={14} /> Add Experience / Internship
                  </button>
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="vstack gap-3">
                  {resume.projects.map((proj, idx) => (
                    <div key={proj.id} className="p-3 rounded border bg-light vstack gap-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="small fw-semibold text-primary">
                          Project #{idx + 1}
                        </span>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger py-0 px-1"
                          onClick={() =>
                            setResume({
                              ...resume,
                              projects: resume.projects.filter((p) => p.id !== proj.id),
                            })
                          }
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Project Name"
                        value={proj.name}
                        onChange={(e) =>
                          setResume({
                            ...resume,
                            projects: resume.projects.map((item) =>
                              item.id === proj.id ? { ...item, name: e.target.value } : item
                            ),
                          })
                        }
                      />
                      <div className="row g-2">
                        <div className="col-sm-6">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Tech Stack (React, Python...)"
                            value={proj.techStack}
                            onChange={(e) =>
                              setResume({
                                ...resume,
                                projects: resume.projects.map((item) =>
                                  item.id === proj.id
                                    ? { ...item, techStack: e.target.value }
                                    : item
                                ),
                              })
                            }
                          />
                        </div>
                        <div className="col-sm-6">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="GitHub / Live URL"
                            value={proj.link}
                            onChange={(e) =>
                              setResume({
                                ...resume,
                                projects: resume.projects.map((item) =>
                                  item.id === proj.id ? { ...item, link: e.target.value } : item
                                ),
                              })
                            }
                          />
                        </div>
                      </div>
                      <textarea
                        className="form-control form-control-sm"
                        rows={3}
                        placeholder="What did you build & achieve? (One bullet per line)"
                        value={proj.bullets}
                        onChange={(e) =>
                          setResume({
                            ...resume,
                            projects: resume.projects.map((item) =>
                              item.id === proj.id ? { ...item, bullets: e.target.value } : item
                            ),
                          })
                        }
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    className="btn btn-primary btn-sm d-inline-flex align-items-center justify-content-center gap-1"
                    onClick={() =>
                      setResume({
                        ...resume,
                        projects: [
                          ...resume.projects,
                          {
                            id: `proj-${Date.now()}`,
                            name: '',
                            techStack: '',
                            link: '',
                            bullets: '',
                          },
                        ],
                      })
                    }
                  >
                    <Plus size={14} /> Add Project
                  </button>
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="vstack gap-3">
                  <div>
                    <label className="form-label small fw-medium">
                      Programming Languages
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Python, C++, TypeScript, Java..."
                      value={resume.skills.languages}
                      onChange={(e) =>
                        setResume({
                          ...resume,
                          skills: { ...resume.skills, languages: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="form-label small fw-medium">
                      Frameworks & Libraries
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="React, PyTorch, Bootstrap, FastAPI..."
                      value={resume.skills.frameworks}
                      onChange={(e) =>
                        setResume({
                          ...resume,
                          skills: { ...resume.skills, frameworks: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="form-label small fw-medium">
                      Developer Tools & Platforms
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Git, Docker, AWS, Figma..."
                      value={resume.skills.tools}
                      onChange={(e) =>
                        setResume({
                          ...resume,
                          skills: { ...resume.skills, tools: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
              )}

              {activeTab === 'achievements' && (
                <div className="vstack gap-3">
                  {resume.achievements.map((ach, idx) => (
                    <div key={ach.id} className="p-3 rounded border bg-light vstack gap-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="small fw-semibold text-primary">
                          Award / Certification #{idx + 1}
                        </span>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger py-0 px-1"
                          onClick={() =>
                            setResume({
                              ...resume,
                              achievements: resume.achievements.filter((a) => a.id !== ach.id),
                            })
                          }
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Title / Certification Name"
                        value={ach.title}
                        onChange={(e) =>
                          setResume({
                            ...resume,
                            achievements: resume.achievements.map((item) =>
                              item.id === ach.id ? { ...item, title: e.target.value } : item
                            ),
                          })
                        }
                      />
                      <div className="row g-2">
                        <div className="col-8">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Issuer / Event"
                            value={ach.issuer}
                            onChange={(e) =>
                              setResume({
                                ...resume,
                                achievements: resume.achievements.map((item) =>
                                  item.id === ach.id ? { ...item, issuer: e.target.value } : item
                                ),
                              })
                            }
                          />
                        </div>
                        <div className="col-4">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Date"
                            value={ach.date}
                            onChange={(e) =>
                              setResume({
                                ...resume,
                                achievements: resume.achievements.map((item) =>
                                  item.id === ach.id ? { ...item, date: e.target.value } : item
                                ),
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="btn btn-primary btn-sm d-inline-flex align-items-center justify-content-center gap-1"
                    onClick={() =>
                      setResume({
                        ...resume,
                        achievements: [
                          ...resume.achievements,
                          { id: `ach-${Date.now()}`, title: '', issuer: '', date: '' },
                        ],
                      })
                    }
                  >
                    <Plus size={14} /> Add Certification / Award
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Live Resume Preview Sheet */}
        <div
          className={`col-lg-7 ${
            mobilePane === 'edit' ? 'd-none d-lg-block' : ''
          }`}
        >
          <div
            id="resume-print-sheet"
            className={`resume-sheet ${
              resume.template === 'modern' ? 'template-modern' : ''
            }`}
          >
            {/* Header */}
            <div
              className={
                resume.template === 'modern'
                  ? 'pb-3 mb-2 border-bottom border-2'
                  : 'text-center pb-3 mb-2 border-bottom'
              }
            >
              <h2 className="fw-bold mb-1" style={{ color: '#023363', fontSize: '1.65rem' }}>
                {resume.fullName || 'Your Name'}
              </h2>
              {resume.headline && (
                <div className="small fw-medium text-secondary-emphasis mb-2" style={{ color: '#475569' }}>
                  {resume.headline}
                </div>
              )}
              <div
                className={`d-flex flex-wrap gap-2 small ${
                  resume.template === 'classic' ? 'justify-content-center' : ''
                }`}
                style={{ fontSize: 12, color: '#334155' }}
              >
                {resume.email && <span>{resume.email}</span>}
                {resume.phone && <span>· {resume.phone}</span>}
                {resume.location && <span>· {resume.location}</span>}
                {resume.linkedin && <span>· {resume.linkedin}</span>}
                {resume.github && <span>· {resume.github}</span>}
                {resume.portfolio && <span>· {resume.portfolio}</span>}
              </div>
            </div>

            {/* Summary */}
            {resume.summary.trim() && (
              <div>
                <div className="resume-section-heading">Professional Summary</div>
                <p className="mb-2" style={{ fontSize: 13 }}>
                  {resume.summary}
                </p>
              </div>
            )}

            {/* Education */}
            {resume.education.length > 0 && (
              <div>
                <div className="resume-section-heading">Education</div>
                <div className="vstack gap-2">
                  {resume.education.map((edu) => (
                    <div key={edu.id}>
                      <div className="d-flex justify-content-between align-items-baseline flex-wrap gap-1">
                        <strong style={{ fontSize: 13.5 }}>
                          {edu.school || 'University / Institution'}
                        </strong>
                        <span style={{ fontSize: 12, color: '#475569' }}>{edu.duration}</span>
                      </div>
                      <div className="d-flex justify-content-between flex-wrap gap-1" style={{ fontSize: 12.5 }}>
                        <span>{edu.degree}</span>
                        {edu.score && <span className="fw-semibold">{edu.score}</span>}
                      </div>
                      {edu.coursework && (
                        <div style={{ fontSize: 12, color: '#475569' }}>
                          <em>Relevant Coursework:</em> {edu.coursework}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Experience */}
            {resume.experience.length > 0 && (
              <div>
                <div className="resume-section-heading">Experience</div>
                <div className="vstack gap-2">
                  {resume.experience.map((exp) => {
                    const bullets = splitBullets(exp.bullets);
                    return (
                      <div key={exp.id}>
                        <div className="d-flex justify-content-between align-items-baseline flex-wrap gap-1">
                          <strong style={{ fontSize: 13.5 }}>
                            {exp.role || 'Role'}
                            {exp.company ? ` — ${exp.company}` : ''}
                          </strong>
                          <span style={{ fontSize: 12, color: '#475569' }}>
                            {[exp.location, exp.duration].filter(Boolean).join(' · ')}
                          </span>
                        </div>
                        {bullets.length > 0 && (
                          <ul className="mb-1 ps-3" style={{ fontSize: 12.5 }}>
                            {bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Projects */}
            {resume.projects.length > 0 && (
              <div>
                <div className="resume-section-heading">Projects</div>
                <div className="vstack gap-2">
                  {resume.projects.map((proj) => {
                    const bullets = splitBullets(proj.bullets);
                    return (
                      <div key={proj.id}>
                        <div className="d-flex justify-content-between align-items-baseline flex-wrap gap-1">
                          <strong style={{ fontSize: 13.5 }}>
                            {proj.name || 'Project Title'}
                            {proj.techStack ? (
                              <span className="fw-normal" style={{ fontSize: 12, color: '#475569' }}>
                                {' '}
                                | {proj.techStack}
                              </span>
                            ) : null}
                          </strong>
                          {proj.link && (
                            <span style={{ fontSize: 11.5, color: '#023363' }}>{proj.link}</span>
                          )}
                        </div>
                        {bullets.length > 0 && (
                          <ul className="mb-1 ps-3" style={{ fontSize: 12.5 }}>
                            {bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Technical Skills */}
            {(resume.skills.languages || resume.skills.frameworks || resume.skills.tools) && (
              <div>
                <div className="resume-section-heading">Technical Skills</div>
                <div className="vstack gap-1" style={{ fontSize: 12.5 }}>
                  {resume.skills.languages && (
                    <div>
                      <strong>Languages:</strong> {resume.skills.languages}
                    </div>
                  )}
                  {resume.skills.frameworks && (
                    <div>
                      <strong>Frameworks &amp; Libraries:</strong> {resume.skills.frameworks}
                    </div>
                  )}
                  {resume.skills.tools && (
                    <div>
                      <strong>Tools &amp; Platforms:</strong> {resume.skills.tools}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Certifications & Achievements */}
            {resume.achievements.length > 0 && (
              <div>
                <div className="resume-section-heading">
                  Certifications &amp; Achievements
                </div>
                <ul className="mb-0 ps-3" style={{ fontSize: 12.5 }}>
                  {resume.achievements.map((ach) => (
                    <li key={ach.id}>
                      <strong>{ach.title || 'Achievement'}</strong>
                      {ach.issuer ? ` — ${ach.issuer}` : ''}
                      {ach.date ? ` (${ach.date})` : ''}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="d-flex justify-content-end align-items-center gap-2 mt-2 small text-muted no-print">
            <FileText size={14} /> Changes auto-save locally and update your live resume immediately.
          </div>
        </div>
      </div>
    </div>
  );
};
