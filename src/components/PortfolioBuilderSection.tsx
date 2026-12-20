import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FolderGit2,
  Globe,
  Mail,
  Pencil,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import { StudentProfile } from '../types';

interface PortfolioProject {
  id: string;
  title: string;
  tag: string;
  techStack: string;
  liveUrl: string;
  repoUrl: string;
  description: string;
}

interface PortfolioExperience {
  id: string;
  title: string;
  org: string;
  duration: string;
  highlight: string;
}

interface PortfolioData {
  themeColor: string;
  layoutStyle: 'showcase' | 'minimal';
  fullName: string;
  headline: string;
  availability: string;
  location: string;
  about: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  skills: string[];
  projects: PortfolioProject[];
  experiences: PortfolioExperience[];
}

type PortfolioTab = 'profile' | 'projects' | 'experience' | 'skills';

const PORTFOLIO_STORAGE_KEY = 'forge_portfolio_builder_v1';

const THEME_PALETTES = [
  { label: 'Forge Navy', color: '#023363' },
  { label: 'Midnight Slate', color: '#1e293b' },
  { label: 'Emerald Teal', color: '#0f766e' },
  { label: 'Royal Indigo', color: '#3730a3' },
];

function createInitialPortfolio(student: StudentProfile): PortfolioData {
  return {
    themeColor: '#023363',
    layoutStyle: 'showcase',
    fullName: `${student.firstName} ${student.lastName}`.trim(),
    headline: `${student.degree} ${student.branch} (${student.yearLabel}) · AI & Full-Stack Builder`,
    availability: 'Open to Summer 2027 Internships',
    location: 'Hyderabad, India',
    about: student.bio,
    email: student.email,
    githubUrl: student.githubUrl,
    linkedinUrl: student.linkedinUrl,
    skills: student.skills,
    projects: [
      {
        id: 'p-1',
        title: 'AI Campus Career Assistant',
        tag: 'AI / Web App',
        techStack: 'React · TypeScript · FastAPI · Python',
        liveUrl: 'https://forgealumnus.com',
        repoUrl: 'https://github.com/forge-student/campus-ai',
        description:
          'Interactive career discovery assistant matching engineering students with internships, hackathons, and mentor sessions.',
      },
      {
        id: 'p-2',
        title: 'Code-a-thon Algorithm Visualizer',
        tag: 'DSA Tool',
        techStack: 'TypeScript · HTML5 Canvas · C++',
        liveUrl: 'https://forgealumnus.com',
        repoUrl: 'https://github.com/forge-student/algo-viz',
        description:
          'Real-time graph, sorting, and dynamic programming visualizer built to help peers prepare for coding competitions.',
      },
    ],
    experiences: [
      {
        id: 'px-1',
        title: 'Student AI & Frontend Contributor',
        org: 'Forge Alumnus Campus Cell',
        duration: '2026 – Present',
        highlight:
          'Built student dashboard workflows and mentored 1st-year peers in Python and Git.',
      },
      {
        id: 'px-2',
        title: 'Game Dev & Interactive AI Workshop',
        org: 'Forge Engineering Mentors',
        duration: 'Nov 2026',
        highlight:
          'Shipped a playable browser prototype with AI NPC behavior during the 150-minute live lab.',
      },
    ],
  };
}

export const PortfolioBuilderSection: React.FC<{
  student: StudentProfile;
  onNotify: (msg: string) => void;
}> = ({ student, onNotify }) => {
  const [portfolio, setPortfolio] = useState<PortfolioData>(() => {
    try {
      const raw = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
      if (raw) return JSON.parse(raw) as PortfolioData;
    } catch {
      // Fall back to student defaults
    }
    return createInitialPortfolio(student);
  });

  const [activeTab, setActiveTab] = useState<PortfolioTab>('profile');
  const [mobilePane, setMobilePane] = useState<'edit' | 'preview'>('edit');
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(portfolio));
    } catch {
      // Ignore quota errors
    }
  }, [portfolio]);

  const portfolioUrl = `https://forgealumnus.com/u/${student.membershipId.toLowerCase()}`;

  const handleAutoBio = () => {
    const topSkills = portfolio.skills.slice(0, 4).join(', ');
    setPortfolio((prev) => ({
      ...prev,
      about: `Hi, I'm ${prev.fullName} — a ${student.branch} undergraduate at ${student.college}. I specialize in ${topSkills || 'software development'} and love turning ideas into fast, accessible web and AI products.`,
    }));
    onNotify('Portfolio bio auto-generated!');
  };

  const handleAddSkill = () => {
    const clean = newSkill.trim();
    if (!clean || portfolio.skills.includes(clean)) return;
    setPortfolio((prev) => ({ ...prev, skills: [...prev.skills, clean] }));
    setNewSkill('');
  };

  const handleExportHtml = () => {
    const previewEl = document.getElementById('portfolio-live-preview');
    if (!previewEl) return;
    const htmlDoc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${portfolio.fullName} | Portfolio</title><link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"><style>body{font-family:system-ui,-apple-system,sans-serif;background:#f8fafc;color:#1e293b;padding:24px 12px}.portfolio-wrap{max-width:960px;margin:0 auto;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 12px 36px rgba(15,23,42,.08)}</style></head><body><div class="portfolio-wrap">${previewEl.innerHTML}</div></body></html>`;
    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${portfolio.fullName.replace(/\s+/g, '_') || 'Student'}_Portfolio.html`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Standalone Portfolio HTML downloaded!');
  };

  const editorTabs: { id: PortfolioTab; label: string; icon: React.ReactNode }[] = [
    { id: 'profile', label: 'Hero & About', icon: <User size={14} /> },
    { id: 'projects', label: 'Projects', icon: <FolderGit2 size={14} /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase size={14} /> },
    { id: 'skills', label: 'Skills & Theme', icon: <Code2 size={14} /> },
  ];

  return (
    <div>
      {/* Header & Export Toolbar */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h4 className="mb-1 fw-semibold underline-fade">Portfolio Builder</h4>
          <p className="text-muted small mb-0 mt-1">
            Enter your profile, projects, and skills — your portfolio site builds automatically
          </p>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2">
          <button
            type="button"
            className="btn btn-secondary btn-sm d-inline-flex align-items-center gap-1"
            onClick={() => {
              navigator.clipboard?.writeText(portfolioUrl).catch(() => {});
              onNotify(`Copied URL: ${portfolioUrl}`);
            }}
          >
            <Copy size={14} /> Copy URL
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm d-inline-flex align-items-center gap-1"
            onClick={handleExportHtml}
          >
            <Download size={14} /> Export Website (.HTML)
          </button>
          <button
            type="button"
            className="btn btn-light btn-sm border"
            onClick={() => {
              setPortfolio(createInitialPortfolio(student));
              onNotify('Portfolio reset to sample defaults.');
            }}
            title="Reset sample portfolio"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Mobile Edit / Live Preview Switcher */}
      <div className="d-lg-none mb-3">
        <div className="important-tabs">
          <button
            type="button"
            className={`important-tab-btn d-inline-flex align-items-center gap-1 ${
              mobilePane === 'edit' ? 'active' : ''
            }`}
            onClick={() => setMobilePane('edit')}
          >
            <Pencil size={14} /> Edit Portfolio
          </button>
          <button
            type="button"
            className={`important-tab-btn d-inline-flex align-items-center gap-1 ${
              mobilePane === 'preview' ? 'active' : ''
            }`}
            onClick={() => setMobilePane('preview')}
          >
            <Eye size={14} /> Live Website Preview
          </button>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Editor Panel */}
        <div className={`col-lg-5 ${mobilePane === 'preview' ? 'd-none d-lg-block' : ''}`}>
          <div className="card mb-0">
            <div className="card-header bg-transparent border-bottom pb-2">
              <div className="d-flex flex-wrap gap-1">
                {editorTabs.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`btn btn-sm d-inline-flex align-items-center gap-1 ${
                      activeTab === t.id ? 'btn-primary' : 'btn-light border'
                    }`}
                    onClick={() => setActiveTab(t.id)}
                  >
                    {t.icon} {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="card-body">
              {activeTab === 'profile' && (
                <div className="vstack gap-3">
                  <div className="row g-2">
                    <div className="col-sm-6">
                      <label className="form-label small fw-medium">Display Name</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={portfolio.fullName}
                        onChange={(e) =>
                          setPortfolio({ ...portfolio, fullName: e.target.value })
                        }
                      />
                    </div>
                    <div className="col-sm-6">
                      <label className="form-label small fw-medium">Location</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={portfolio.location}
                        onChange={(e) =>
                          setPortfolio({ ...portfolio, location: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label small fw-medium">Hero Headline</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      value={portfolio.headline}
                      onChange={(e) =>
                        setPortfolio({ ...portfolio, headline: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="form-label small fw-medium">Availability Badge</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      value={portfolio.availability}
                      onChange={(e) =>
                        setPortfolio({ ...portfolio, availability: e.target.value })
                      }
                      placeholder="Open to Internships"
                    />
                  </div>

                  <div className="row g-2">
                    <div className="col-sm-4">
                      <label className="form-label small fw-medium">Contact Email</label>
                      <input
                        type="email"
                        className="form-control form-control-sm"
                        value={portfolio.email}
                        onChange={(e) =>
                          setPortfolio({ ...portfolio, email: e.target.value })
                        }
                      />
                    </div>
                    <div className="col-sm-4">
                      <label className="form-label small fw-medium">GitHub URL</label>
                      <input
                        type="url"
                        className="form-control form-control-sm"
                        value={portfolio.githubUrl}
                        onChange={(e) =>
                          setPortfolio({ ...portfolio, githubUrl: e.target.value })
                        }
                      />
                    </div>
                    <div className="col-sm-4">
                      <label className="form-label small fw-medium">LinkedIn URL</label>
                      <input
                        type="url"
                        className="form-control form-control-sm"
                        value={portfolio.linkedinUrl}
                        onChange={(e) =>
                          setPortfolio({ ...portfolio, linkedinUrl: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <label className="form-label small fw-medium mb-0">About Me</label>
                      <button
                        type="button"
                        className="btn btn-gold btn-sm py-0 px-2 d-inline-flex align-items-center gap-1"
                        style={{ fontSize: 11 }}
                        onClick={handleAutoBio}
                      >
                        <Sparkles size={12} /> Auto-Generate
                      </button>
                    </div>
                    <textarea
                      className="form-control form-control-sm"
                      rows={4}
                      value={portfolio.about}
                      onChange={(e) =>
                        setPortfolio({ ...portfolio, about: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="vstack gap-3">
                  {portfolio.projects.map((proj, idx) => (
                    <div key={proj.id} className="p-3 rounded border bg-light vstack gap-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="small fw-semibold text-primary">
                          Project #{idx + 1}
                        </span>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger py-0 px-1"
                          onClick={() =>
                            setPortfolio({
                              ...portfolio,
                              projects: portfolio.projects.filter((p) => p.id !== proj.id),
                            })
                          }
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <div className="row g-2">
                        <div className="col-sm-7">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Project Title"
                            value={proj.title}
                            onChange={(e) =>
                              setPortfolio({
                                ...portfolio,
                                projects: portfolio.projects.map((p) =>
                                  p.id === proj.id ? { ...p, title: e.target.value } : p
                                ),
                              })
                            }
                          />
                        </div>
                        <div className="col-sm-5">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Tag (AI / Web App)"
                            value={proj.tag}
                            onChange={(e) =>
                              setPortfolio({
                                ...portfolio,
                                projects: portfolio.projects.map((p) =>
                                  p.id === proj.id ? { ...p, tag: e.target.value } : p
                                ),
                              })
                            }
                          />
                        </div>
                      </div>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Tech Stack"
                        value={proj.techStack}
                        onChange={(e) =>
                          setPortfolio({
                            ...portfolio,
                            projects: portfolio.projects.map((p) =>
                              p.id === proj.id ? { ...p, techStack: e.target.value } : p
                            ),
                          })
                        }
                      />
                      <div className="row g-2">
                        <div className="col-sm-6">
                          <input
                            type="url"
                            className="form-control form-control-sm"
                            placeholder="Live Demo URL"
                            value={proj.liveUrl}
                            onChange={(e) =>
                              setPortfolio({
                                ...portfolio,
                                projects: portfolio.projects.map((p) =>
                                  p.id === proj.id ? { ...p, liveUrl: e.target.value } : p
                                ),
                              })
                            }
                          />
                        </div>
                        <div className="col-sm-6">
                          <input
                            type="url"
                            className="form-control form-control-sm"
                            placeholder="GitHub Repo URL"
                            value={proj.repoUrl}
                            onChange={(e) =>
                              setPortfolio({
                                ...portfolio,
                                projects: portfolio.projects.map((p) =>
                                  p.id === proj.id ? { ...p, repoUrl: e.target.value } : p
                                ),
                              })
                            }
                          />
                        </div>
                      </div>
                      <textarea
                        className="form-control form-control-sm"
                        rows={2}
                        placeholder="Project description & impact"
                        value={proj.description}
                        onChange={(e) =>
                          setPortfolio({
                            ...portfolio,
                            projects: portfolio.projects.map((p) =>
                              p.id === proj.id ? { ...p, description: e.target.value } : p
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
                      setPortfolio({
                        ...portfolio,
                        projects: [
                          ...portfolio.projects,
                          {
                            id: `p-${Date.now()}`,
                            title: '',
                            tag: 'Web App',
                            techStack: '',
                            liveUrl: '',
                            repoUrl: '',
                            description: '',
                          },
                        ],
                      })
                    }
                  >
                    <Plus size={14} /> Add Project
                  </button>
                </div>
              )}

              {activeTab === 'experience' && (
                <div className="vstack gap-3">
                  {portfolio.experiences.map((exp, idx) => (
                    <div key={exp.id} className="p-3 rounded border bg-light vstack gap-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="small fw-semibold text-primary">
                          Milestone #{idx + 1}
                        </span>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger py-0 px-1"
                          onClick={() =>
                            setPortfolio({
                              ...portfolio,
                              experiences: portfolio.experiences.filter(
                                (item) => item.id !== exp.id
                              ),
                            })
                          }
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Role or Event Title"
                        value={exp.title}
                        onChange={(e) =>
                          setPortfolio({
                            ...portfolio,
                            experiences: portfolio.experiences.map((item) =>
                              item.id === exp.id ? { ...item, title: e.target.value } : item
                            ),
                          })
                        }
                      />
                      <div className="row g-2">
                        <div className="col-sm-7">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Organization / Host"
                            value={exp.org}
                            onChange={(e) =>
                              setPortfolio({
                                ...portfolio,
                                experiences: portfolio.experiences.map((item) =>
                                  item.id === exp.id ? { ...item, org: e.target.value } : item
                                ),
                              })
                            }
                          />
                        </div>
                        <div className="col-sm-5">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Duration"
                            value={exp.duration}
                            onChange={(e) =>
                              setPortfolio({
                                ...portfolio,
                                experiences: portfolio.experiences.map((item) =>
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
                        rows={2}
                        placeholder="Key highlight"
                        value={exp.highlight}
                        onChange={(e) =>
                          setPortfolio({
                            ...portfolio,
                            experiences: portfolio.experiences.map((item) =>
                              item.id === exp.id ? { ...item, highlight: e.target.value } : item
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
                      setPortfolio({
                        ...portfolio,
                        experiences: [
                          ...portfolio.experiences,
                          {
                            id: `px-${Date.now()}`,
                            title: '',
                            org: '',
                            duration: '',
                            highlight: '',
                          },
                        ],
                      })
                    }
                  >
                    <Plus size={14} /> Add Experience / Milestone
                  </button>
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="vstack gap-3">
                  <div>
                    <label className="form-label small fw-medium">Portfolio Layout</label>
                    <select
                      className="form-select form-select-sm"
                      value={portfolio.layoutStyle}
                      onChange={(e) =>
                        setPortfolio({
                          ...portfolio,
                          layoutStyle: e.target.value as 'showcase' | 'minimal',
                        })
                      }
                    >
                      <option value="showcase">Hero Showcase (Banner + Cards)</option>
                      <option value="minimal">Minimal Developer</option>
                    </select>
                  </div>

                  <div>
                    <label className="form-label small fw-medium">Accent Color</label>
                    <div className="d-flex flex-wrap gap-2">
                      {THEME_PALETTES.map((p) => (
                        <button
                          key={p.color}
                          type="button"
                          className={`btn btn-sm d-inline-flex align-items-center gap-2 ${
                            portfolio.themeColor === p.color
                              ? 'btn-dark'
                              : 'btn-light border'
                          }`}
                          onClick={() =>
                            setPortfolio({ ...portfolio, themeColor: p.color })
                          }
                        >
                          <span
                            className="rounded-circle"
                            style={{ width: 14, height: 14, backgroundColor: p.color }}
                          />
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="form-label small fw-medium">Skills & Technologies</label>
                    <div className="d-flex flex-wrap gap-2 mb-2">
                      {portfolio.skills.map((skill) => (
                        <span
                          key={skill}
                          className="badge bg-primary-subtle text-primary d-inline-flex align-items-center gap-1 py-2 px-2"
                        >
                          {skill}
                          <button
                            type="button"
                            className="btn btn-link p-0 text-primary"
                            onClick={() =>
                              setPortfolio({
                                ...portfolio,
                                skills: portfolio.skills.filter((s) => s !== skill),
                              })
                            }
                            aria-label={`Remove ${skill}`}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="input-group input-group-sm">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Add skill (e.g. Next.js)"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddSkill();
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleAddSkill}
                      >
                        <Plus size={14} /> Add
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Live Portfolio Browser Frame */}
        <div className={`col-lg-7 ${mobilePane === 'edit' ? 'd-none d-lg-block' : ''}`}>
          <div className="card overflow-hidden border shadow-sm mb-0">
            {/* Browser Bar */}
            <div className="px-3 py-2 bg-light border-bottom d-flex justify-content-between align-items-center gap-2">
              <div className="d-flex align-items-center gap-1">
                <span className="rounded-circle bg-danger" style={{ width: 10, height: 10 }} />
                <span className="rounded-circle bg-warning" style={{ width: 10, height: 10 }} />
                <span className="rounded-circle bg-success" style={{ width: 10, height: 10 }} />
              </div>
              <div className="small text-muted text-truncate d-flex align-items-center gap-1">
                <Globe size={12} /> {portfolioUrl}
              </div>
              <span className="badge bg-primary-subtle text-primary">Live Preview</span>
            </div>

            {/* Live Portfolio Website Body */}
            <div id="portfolio-live-preview">
              {/* Hero */}
              <div
                className={
                  portfolio.layoutStyle === 'showcase'
                    ? 'p-4 p-md-5 text-white'
                    : 'p-4 p-md-5 bg-white border-bottom'
                }
                style={
                  portfolio.layoutStyle === 'showcase'
                    ? { backgroundColor: portfolio.themeColor }
                    : undefined
                }
              >
                {portfolio.availability && (
                  <span className="bg-member mb-3">{portfolio.availability}</span>
                )}
                <h2
                  className={`fw-bold mb-1 ${
                    portfolio.layoutStyle === 'showcase' ? 'text-white' : 'text-primary'
                  }`}
                >
                  {portfolio.fullName || 'Your Name'}
                </h2>
                <p
                  className={`mb-3 ${
                    portfolio.layoutStyle === 'showcase' ? 'text-white-50' : 'text-muted'
                  }`}
                >
                  {portfolio.headline} {portfolio.location ? `· ${portfolio.location}` : ''}
                </p>
                <p
                  className={`small mb-4 ${
                    portfolio.layoutStyle === 'showcase' ? 'text-white-50' : 'text-muted'
                  }`}
                  style={{ maxWidth: 620 }}
                >
                  {portfolio.about}
                </p>

                <div className="d-flex flex-wrap gap-2">
                  {portfolio.email && (
                    <a
                      href={`mailto:${portfolio.email}`}
                      className={`btn btn-sm d-inline-flex align-items-center gap-1 ${
                        portfolio.layoutStyle === 'showcase' ? 'btn-gold' : 'btn-primary'
                      }`}
                    >
                      <Mail size={13} /> Contact Me
                    </a>
                  )}
                  {portfolio.githubUrl && (
                    <a
                      href={portfolio.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`btn btn-sm d-inline-flex align-items-center gap-1 ${
                        portfolio.layoutStyle === 'showcase'
                          ? 'btn-outline-light'
                          : 'btn-secondary'
                      }`}
                    >
                      GitHub <ExternalLink size={12} />
                    </a>
                  )}
                  {portfolio.linkedinUrl && (
                    <a
                      href={portfolio.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`btn btn-sm d-inline-flex align-items-center gap-1 ${
                        portfolio.layoutStyle === 'showcase'
                          ? 'btn-outline-light'
                          : 'btn-secondary'
                      }`}
                    >
                      LinkedIn <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>

              <div className="p-4">
                {/* Skills */}
                {portfolio.skills.length > 0 && (
                  <div className="mb-4">
                    <h6 className="fw-bold text-uppercase small text-primary mb-2">
                      Skills &amp; Stack
                    </h6>
                    <div className="d-flex flex-wrap gap-2">
                      {portfolio.skills.map((skill) => (
                        <span
                          key={skill}
                          className="badge bg-light text-dark border px-2 py-2 fw-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Featured Projects */}
                {portfolio.projects.length > 0 && (
                  <div className="mb-4">
                    <h6 className="fw-bold text-uppercase small text-primary mb-3">
                      Featured Projects
                    </h6>
                    <div className="row g-3">
                      {portfolio.projects.map((proj) => (
                        <div key={proj.id} className="col-md-6">
                          <div className="border rounded-3 p-3 h-100 d-flex flex-column justify-content-between">
                            <div>
                              <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                                <h6 className="fw-semibold mb-0">
                                  {proj.title || 'Untitled Project'}
                                </h6>
                                {proj.tag && (
                                  <span className="bg-member flex-shrink-0">{proj.tag}</span>
                                )}
                              </div>
                              {proj.techStack && (
                                <div className="small text-primary fw-medium mb-2">
                                  {proj.techStack}
                                </div>
                              )}
                              <p className="small text-muted mb-3">{proj.description}</p>
                            </div>
                            <div className="d-flex gap-2">
                              {proj.liveUrl && (
                                <a
                                  href={proj.liveUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="btn btn-primary btn-sm flex-grow-1"
                                >
                                  Live Demo
                                </a>
                              )}
                              {proj.repoUrl && (
                                <a
                                  href={proj.repoUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="btn btn-secondary btn-sm flex-grow-1"
                                >
                                  Code
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Experience & Milestones */}
                {portfolio.experiences.length > 0 && (
                  <div>
                    <h6 className="fw-bold text-uppercase small text-primary mb-3">
                      Experience &amp; Highlights
                    </h6>
                    <div className="vstack gap-2">
                      {portfolio.experiences.map((exp) => (
                        <div key={exp.id} className="p-3 rounded bg-light border">
                          <div className="d-flex justify-content-between flex-wrap gap-1 mb-1">
                            <span className="fw-semibold small">
                              {exp.title || 'Role / Milestone'}
                              {exp.org ? ` · ${exp.org}` : ''}
                            </span>
                            <span className="small text-muted">{exp.duration}</span>
                          </div>
                          <p className="small text-muted mb-0">{exp.highlight}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
