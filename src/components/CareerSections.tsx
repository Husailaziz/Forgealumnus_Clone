import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bookmark,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  Image as ImageIcon,
  LayoutGrid,
  List,
  MapPin,
  Search,
  Trophy,
  Users,
} from 'lucide-react';
import { EVENTS_DATA, JOBS_DATA } from '../data/mockData';
import { ApplicationRecord, EventItem, JobItem } from '../types';
import { ForgeLogo } from './ForgeLogo';

interface JobsSectionProps {
  campusOnly?: boolean;
  applications: ApplicationRecord[];
  savedJobIds: string[];
  onToggleSaveJob: (jobId: string) => void;
  onApplyJob: (job: JobItem, note?: string) => void;
}

export const JobsSection: React.FC<JobsSectionProps> = ({
  campusOnly = false,
  applications,
  savedJobIds,
  onToggleSaveJob,
  onApplyJob,
}) => {
  const [typeFilter, setTypeFilter] = useState<'All' | JobItem['type']>('All');
  const [modeFilter, setModeFilter] = useState<'All' | JobItem['mode']>('All');
  const [localSearch, setLocalSearch] = useState('');
  const [selectedJob, setSelectedJob] = useState<JobItem | null>(null);
  const [coverNote, setCoverNote] = useState('');

  const query = localSearch.trim().toLowerCase();

  const filteredJobs = JOBS_DATA.filter((job) => {
    if (campusOnly && !job.campusOnly) return false;
    const matchesType = typeFilter === 'All' || job.type === typeFilter;
    const matchesMode = modeFilter === 'All' || job.mode === modeFilter;
    const matchesQuery =
      !query ||
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.skills.some((s) => s.toLowerCase().includes(query));
    return matchesType && matchesMode && matchesQuery;
  });

  const isApplied = (id: string) =>
    applications.some((a) => a.kind === 'Job' && a.targetId === id);

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h4 className="mb-1 fw-semibold underline-fade">
            {campusOnly ? 'College Career Hub' : 'Career Hub'}
          </h4>
          <p className="text-muted small mb-0 mt-1">
            {campusOnly
              ? 'Campus-exclusive internships and placement drives for your institute'
              : 'Explore 174+ curated internships and full-time career opportunities'}
          </p>
        </div>
        <span className="bg-member">{filteredJobs.length} Active Openings</span>
      </div>

      {/* Filters */}
      <div className="card mb-4">
        <div className="card-body">
          <div className="row g-3 align-items-center">
            <div className="col-md-5 position-relative">
              <Search
                size={15}
                className="position-absolute text-muted"
                style={{ left: 22, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                className="form-control ps-5"
                placeholder="Search by role, company, or skill..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <div className="btn-group w-100" role="group">
                {(['All', 'Internship', 'Full-Time', 'Part-Time'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`btn btn-sm ${
                      typeFilter === t ? 'btn-primary' : 'btn-outline-secondary'
                    }`}
                    onClick={() => setTypeFilter(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="col-md-3">
              <select
                className="form-select form-select-sm"
                value={modeFilter}
                onChange={(e) => setModeFilter(e.target.value as 'All' | JobItem['mode'])}
              >
                <option value="All">All Work Modes</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-Site">On-Site</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Job Cards */}
      <div className="row g-4">
        {filteredJobs.map((job) => {
          const applied = isApplied(job.id);
          const saved = savedJobIds.includes(job.id);
          return (
            <div key={job.id} className="col-md-6 col-xl-4">
              <div className="card custom-card h-100 mb-0">
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="rounded-3 avatar-title flex-shrink-0"
                          style={{ width: 46, height: 46, fontSize: 15 }}
                        >
                          {job.companyTag}
                        </div>
                        <div>
                          <h6 className="fw-semibold mb-0">{job.title}</h6>
                          <div className="text-muted small">{job.company}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border"
                        onClick={() => onToggleSaveJob(job.id)}
                        title={saved ? 'Remove bookmark' : 'Save job'}
                      >
                        <Bookmark
                          size={15}
                          fill={saved ? '#ffd701' : 'none'}
                          color={saved ? '#023363' : 'currentColor'}
                        />
                      </button>
                    </div>

                    <div className="d-flex flex-wrap gap-2 mb-3">
                      <span className="badge bg-primary-subtle text-primary">{job.type}</span>
                      <span className="badge bg-light text-dark border">{job.mode}</span>
                      <span className="bg-member">{job.compensation}</span>
                    </div>

                    <p className="text-muted small mb-3">{job.description}</p>

                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {job.skills.map((s) => (
                        <span key={s} className="badge bg-light text-secondary border">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-top">
                    <div className="d-flex justify-content-between text-muted small mb-3">
                      <span className="d-flex align-items-center gap-1">
                        <MapPin size={13} /> {job.location}
                      </span>
                      <span className="d-flex align-items-center gap-1">
                        <Clock size={13} /> Due {job.deadline}
                      </span>
                    </div>

                    {applied ? (
                      <button
                        type="button"
                        className="btn btn-done btn-sm w-100 d-flex align-items-center justify-content-center gap-1"
                        disabled
                      >
                        <CheckCircle2 size={15} /> Applied
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm w-100"
                        onClick={() => {
                          setSelectedJob(job);
                          setCoverNote('');
                        }}
                      >
                        Apply Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Apply Modal */}
      {selectedJob && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          tabIndex={-1}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-semibold">Apply: {selectedJob.title}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedJob(null)}
                />
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onApplyJob(selectedJob, coverNote);
                  setSelectedJob(null);
                }}
              >
                <div className="modal-body">
                  <p className="small text-muted mb-3">
                    Applying to <strong>{selectedJob.company}</strong> ({selectedJob.location}) ·{' '}
                    <span className="text-primary fw-semibold">{selectedJob.compensation}</span>
                  </p>
                  <div className="mb-3">
                    <label className="form-label small fw-medium">Attached Resume</label>
                    <div className="p-2 rounded bg-light border small d-flex justify-content-between">
                      <span>Husail_Abul_Aziz_Resume.pdf</span>
                      <span className="text-success fw-medium">Ready</span>
                    </div>
                  </div>
                  <div className="mb-0">
                    <label className="form-label small fw-medium">
                      Cover Note (Optional)
                    </label>
                    <textarea
                      className="form-control"
                      rows={3}
                      placeholder="Highlight relevant projects, coursework, or competitions..."
                      value={coverNote}
                      onChange={(e) => setCoverNote(e.target.value)}
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedJob(null)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm">
                    Submit Application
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

type EventViewMode = 'grid' | 'list' | 'attended';

interface EventPictureProps {
  event: EventItem;
  variant: 'card' | 'thumb';
  attended?: boolean;
}

const EventPicture: React.FC<EventPictureProps> = ({ event, variant, attended }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={variant === 'card' ? 'event-picture-box' : 'event-picture-thumb'}
      style={{ background: event.imageAccent }}
    >
      {event.imageUrl && !imgFailed ? (
        <img
          src={event.imageUrl}
          alt={event.title}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="w-100 h-100 d-flex flex-column align-items-center justify-content-center text-white-50 gap-1">
          <ImageIcon size={variant === 'card' ? 28 : 22} className="text-secondary opacity-75" />
          <span style={{ fontSize: 11 }}>{event.category}</span>
        </div>
      )}
      <div className="event-picture-overlay" />
      <span
        className="bg-member position-absolute"
        style={{ top: 10, left: 10, zIndex: 2 }}
      >
        {event.category}
      </span>
      {attended && (
        <span
          className="badge bg-success position-absolute d-inline-flex align-items-center gap-1"
          style={{ top: 10, right: 10, zIndex: 2, fontSize: 10 }}
        >
          <CheckCircle2 size={11} /> Attended
        </span>
      )}
    </div>
  );
};

interface EventDetailsViewProps {
  event: EventItem;
  upcomingEvents: EventItem[];
  registered: boolean;
  attended: boolean;
  onBack: () => void;
  onSelectEvent: (eventId: string) => void;
  onRegisterEvent: (event: EventItem) => void;
  onMarkAttended: (event: EventItem) => void;
}

const EventDetailsView: React.FC<EventDetailsViewProps> = ({
  event,
  upcomingEvents,
  registered,
  attended,
  onBack,
  onSelectEvent,
  onRegisterEvent,
  onMarkAttended,
}) => {
  const [bannerFailed, setBannerFailed] = useState(false);

  return (
    <div>
      <div className="mb-3">
        <button
          type="button"
          className="btn btn-light btn-sm border d-inline-flex align-items-center gap-1"
          onClick={onBack}
        >
          <ArrowLeft size={14} /> Back to Events
        </button>
      </div>

      <div className="row g-4">
        {/* Left Main Event Card matching screenshot */}
        <div className="col-xl-8">
          <div className="card mb-0">
            <div className="card-body p-4">
              {/* Large Event Banner Picture */}
              <div
                className="event-hero-banner"
                style={{ background: event.imageAccent }}
              >
                {event.imageUrl && !bannerFailed ? (
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    onError={() => setBannerFailed(true)}
                  />
                ) : (
                  <div className="w-100 h-100 d-flex flex-column align-items-center justify-content-center text-white gap-2 p-4 text-center">
                    <ImageIcon size={44} className="text-secondary" />
                    <h4 className="text-white fw-bold mb-0">{event.title}</h4>
                    <span className="bg-member">{event.category}</span>
                  </div>
                )}
              </div>

              {/* Event Title */}
              <h3 className="fw-bold mt-4 mb-3" style={{ fontSize: '1.55rem' }}>
                {event.title}
              </h3>

              {/* Organizer Row + Status/Action Box */}
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pb-3 border-bottom">
                <div className="d-flex align-items-center gap-3">
                  <div className="event-organizer-ring">
                    <ForgeLogo variant="key" height={24} />
                  </div>
                  <div>
                    <div className="fw-semibold small">{event.host}</div>
                    <div className="text-muted" style={{ fontSize: 12 }}>
                      {event.date}
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  {attended ? (
                    <span className="btn btn-done btn-sm px-3">
                      <CheckCircle2 size={14} className="me-1" /> Attended
                    </span>
                  ) : registered ? (
                    <>
                      <span className="btn btn-done btn-sm px-3">
                        <CheckCircle2 size={14} className="me-1" /> Registered
                      </span>
                      <button
                        type="button"
                        className="btn btn-outline-success btn-sm px-3"
                        onClick={() => onMarkAttended(event)}
                      >
                        Check In
                      </button>
                    </>
                  ) : event.registrationClosed ? (
                    <button
                      type="button"
                      className="btn btn-outline-primary btn-sm px-3"
                      disabled
                    >
                      Registrations Closed
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm px-4"
                      onClick={() => onRegisterEvent(event)}
                    >
                      Register Now
                    </button>
                  )}
                </div>
              </div>

              {/* Description Body */}
              <div className="pt-4">
                <p className="text-muted lh-lg mb-3" style={{ fontSize: 14 }}>
                  {event.description}
                </p>
                <div className="p-3 rounded bg-primary-subtle small text-primary fw-medium">
                  Highlights: {event.prizeOrCert} · Mode: {event.mode}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Event Details Table + Upcoming Sessions matching screenshot */}
        <div className="col-xl-4">
          <div className="card mb-4">
            <div className="card-body p-4">
              <h5 className="fw-semibold mb-3">Event Details</h5>
              <div className="table-responsive">
                <table className="table table-bordered align-middle mb-0 small">
                  <tbody>
                    <tr>
                      <th className="fw-semibold" style={{ width: '44%' }}>
                        Date
                      </th>
                      <td>{event.isoDate || event.date}</td>
                    </tr>
                    <tr>
                      <th className="fw-semibold">Time</th>
                      <td>{event.startTime || event.time}</td>
                    </tr>
                    <tr>
                      <th className="fw-semibold">Venue</th>
                      <td>{event.venue}</td>
                    </tr>
                    <tr>
                      <th className="fw-semibold">Price</th>
                      <td>{event.price || 'Free'}</td>
                    </tr>
                    <tr>
                      <th className="fw-semibold">Total Seat</th>
                      <td>{event.totalSeats ?? 50}</td>
                    </tr>
                    <tr>
                      <th className="fw-semibold">Remaining Seat</th>
                      <td>{event.seatsLeft}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="card mb-0">
            <div className="card-body p-4">
              <h5 className="fw-semibold mb-3">Upcoming Sessions</h5>
              <div className="vstack gap-3">
                {upcomingEvents.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="upcoming-session-card"
                    role="button"
                    onClick={() => onSelectEvent(item.id)}
                  >
                    <h6 className="fw-semibold mb-2 lh-base" style={{ fontSize: 16 }}>
                      {item.title}
                    </h6>
                    <div className="small text-muted d-flex justify-content-between align-items-center">
                      <span>{item.date}</span>
                      <span className="text-primary fw-medium">View Details →</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface EventsSectionProps {
  campusOnly?: boolean;
  applications: ApplicationRecord[];
  attendedEventIds: string[];
  selectedEventId: string | null;
  onSelectEventId: (eventId: string | null) => void;
  onRegisterEvent: (event: EventItem) => void;
  onMarkAttended: (event: EventItem) => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({
  campusOnly = false,
  applications,
  attendedEventIds,
  selectedEventId,
  onSelectEventId,
  onRegisterEvent,
  onMarkAttended,
}) => {
  const [viewMode, setViewMode] = useState<EventViewMode>('grid');
  const [category, setCategory] = useState<'All' | EventItem['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const categories: ('All' | EventItem['category'])[] = [
    'All',
    'Hackathon',
    'Code-a-thon',
    'Ideathon',
    'Workshop',
    'Networking',
    'Panel Discussion',
  ];

  const isRegistered = (id: string) =>
    applications.some((a) => a.kind === 'Event' && a.targetId === id);

  const isAttended = (id: string) => attendedEventIds.includes(id);

  const query = searchQuery.trim().toLowerCase();
  const scopedEvents = EVENTS_DATA.filter((evt) => (!campusOnly ? true : Boolean(evt.campusOnly)));

  const selectedEvent = selectedEventId
    ? EVENTS_DATA.find((e) => e.id === selectedEventId) || null
    : null;

  if (selectedEvent) {
    const upcomingOthers = scopedEvents.filter((e) => e.id !== selectedEvent.id);
    return (
      <EventDetailsView
        event={selectedEvent}
        upcomingEvents={upcomingOthers}
        registered={isRegistered(selectedEvent.id)}
        attended={isAttended(selectedEvent.id)}
        onBack={() => onSelectEventId(null)}
        onSelectEvent={(id) => {
          onSelectEventId(id);
          window.scrollTo(0, 0);
        }}
        onRegisterEvent={onRegisterEvent}
        onMarkAttended={onMarkAttended}
      />
    );
  }

  const attendedEvents = scopedEvents.filter((evt) => isAttended(evt.id));

  const filteredEvents = scopedEvents.filter((evt) => {
    if (viewMode === 'attended' && !isAttended(evt.id)) return false;
    const matchesCat = category === 'All' || evt.category === category;
    const matchesQuery =
      !query ||
      evt.title.toLowerCase().includes(query) ||
      evt.category.toLowerCase().includes(query) ||
      evt.description.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  const renderActionButtons = (evt: EventItem) => {
    const registered = isRegistered(evt.id);
    const attended = isAttended(evt.id);

    return (
      <div className="d-flex flex-column gap-2">
        <button
          type="button"
          className="btn btn-secondary btn-sm w-100 d-inline-flex align-items-center justify-content-center gap-1"
          onClick={() => {
            onSelectEventId(evt.id);
            window.scrollTo(0, 0);
          }}
        >
          <Eye size={14} /> View Details
        </button>

        {viewMode === 'attended' || attended ? (
          <button
            type="button"
            className="btn btn-done btn-sm w-100 d-inline-flex align-items-center justify-content-center gap-1"
            disabled
          >
            <CheckCircle2 size={14} /> Attended
          </button>
        ) : registered ? (
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-done btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-1"
              disabled
            >
              <CheckCircle2 size={14} /> Registered
            </button>
            <button
              type="button"
              className="btn btn-outline-success btn-sm"
              onClick={() => onMarkAttended(evt)}
              title="Mark event as attended"
            >
              Check In
            </button>
          </div>
        ) : evt.registrationClosed ? (
          <button type="button" className="btn btn-outline-primary btn-sm w-100" disabled>
            Registrations Closed
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary btn-sm w-100"
            onClick={() => onRegisterEvent(evt)}
          >
            Register Now
          </button>
        )}
      </div>
    );
  };

  return (
    <div>
      {/* Header + View Switcher */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h4 className="mb-1 fw-semibold underline-fade">
            {campusOnly ? 'College Events' : 'Events'}
          </h4>
          <p className="text-muted small mb-0 mt-1">
            {campusOnly
              ? 'Exclusive campus events hosted at your college & partner chapters'
              : 'Browse and register for upcoming Forge Alumnus events'}
          </p>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2">
          <div className="important-tabs">
            <button
              type="button"
              className={`important-tab-btn d-inline-flex align-items-center gap-1 ${
                viewMode === 'grid' ? 'active' : ''
              }`}
              onClick={() => setViewMode('grid')}
            >
              <LayoutGrid size={14} /> Grid View
            </button>
            <button
              type="button"
              className={`important-tab-btn d-inline-flex align-items-center gap-1 ${
                viewMode === 'list' ? 'active' : ''
              }`}
              onClick={() => setViewMode('list')}
            >
              <List size={14} /> List View
            </button>
            <button
              type="button"
              className={`important-tab-btn d-inline-flex align-items-center gap-1 ${
                viewMode === 'attended' ? 'active' : ''
              }`}
              onClick={() => setViewMode('attended')}
            >
              <Award size={14} /> Attended Events ({attendedEvents.length})
            </button>
          </div>
          <span className="bg-member">{filteredEvents.length} Events</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="card mb-4">
        <div className="card-body py-3">
          <div className="row g-3 align-items-center">
            <div className="col-lg-8 d-flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`btn btn-sm ${
                    category === cat ? 'btn-primary' : 'btn-light border'
                  }`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="col-lg-4 position-relative">
              <Search
                size={15}
                className="position-absolute text-muted"
                style={{ left: 22, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                className="form-control form-control-sm ps-5"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="card mb-0">
          <div className="card-body text-center py-5 text-muted">
            {viewMode === 'attended'
              ? 'No attended events match your filter yet. Register for an event and click "Check In" to record attendance.'
              : 'No events match your current filters.'}
          </div>
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid View: strictly 4 events in a row on desktop (col-xl-3) with picture space */
        <div className="row g-3">
          {filteredEvents.map((evt) => (
            <div key={evt.id} className="col-12 col-sm-6 col-xl-3">
              <div className="card custom-card h-100 overflow-hidden mb-0">
                <div
                  role="button"
                  onClick={() => {
                    onSelectEventId(evt.id);
                    window.scrollTo(0, 0);
                  }}
                >
                  <EventPicture
                    event={evt}
                    variant="card"
                    attended={isAttended(evt.id)}
                  />
                </div>

                <div className="card-body p-3 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                      <h6
                        className="fw-semibold mb-0"
                        role="button"
                        style={{ fontSize: 14 }}
                        onClick={() => {
                          onSelectEventId(evt.id);
                          window.scrollTo(0, 0);
                        }}
                      >
                        {evt.title}
                      </h6>
                      <Trophy size={16} className="text-primary flex-shrink-0 mt-1" />
                    </div>
                    <p className="small text-muted mb-3" style={{ fontSize: 12 }}>
                      {evt.description}
                    </p>
                    <div className="vstack gap-1 small mb-3" style={{ fontSize: 12 }}>
                      <div className="d-flex align-items-center gap-2">
                        <Calendar size={13} className="text-primary flex-shrink-0" />
                        <span>{evt.date}</span>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <MapPin size={13} className="text-primary flex-shrink-0" />
                        <span className="text-truncate">{evt.venue}</span>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <Users size={13} className="text-primary flex-shrink-0" />
                        <span>
                          {evt.mode} · {evt.seatsLeft} seats left
                        </span>
                      </div>
                    </div>
                    <div
                      className="p-2 rounded bg-primary-subtle small fw-medium text-primary mb-3"
                      style={{ fontSize: 11.5 }}
                    >
                      {evt.prizeOrCert}
                    </div>
                  </div>

                  {renderActionButtons(evt)}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List View & Attended Events View with picture thumbnail */
        <div className="vstack gap-3">
          {filteredEvents.map((evt) => {
            const attended = isAttended(evt.id);
            return (
              <div key={evt.id} className="card custom-card mb-0">
                <div className="card-body p-3">
                  <div className="d-flex flex-column flex-md-row align-items-md-center gap-3">
                    <div
                      role="button"
                      onClick={() => {
                        onSelectEventId(evt.id);
                        window.scrollTo(0, 0);
                      }}
                    >
                      <EventPicture event={evt} variant="thumb" attended={attended} />
                    </div>

                    <div className="flex-grow-1">
                      <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                        <h6
                          className="fw-semibold mb-0"
                          role="button"
                          onClick={() => {
                            onSelectEventId(evt.id);
                            window.scrollTo(0, 0);
                          }}
                        >
                          {evt.title}
                        </h6>
                        <span className="badge bg-primary-subtle text-primary">
                          {evt.mode}
                        </span>
                        {viewMode === 'attended' && (
                          <span className="badge bg-success-subtle text-success">
                            Attended on {evt.attendedDate || evt.date}
                          </span>
                        )}
                      </div>
                      <p className="small text-muted mb-2">{evt.description}</p>
                      <div className="d-flex flex-wrap gap-3 small text-muted">
                        <span className="d-inline-flex align-items-center gap-1">
                          <Calendar size={13} className="text-primary" /> {evt.date} · {evt.time}
                        </span>
                        <span className="d-inline-flex align-items-center gap-1">
                          <MapPin size={13} className="text-primary" /> {evt.venue}
                        </span>
                        <span className="d-inline-flex align-items-center gap-1 text-primary fw-medium">
                          <Trophy size={13} /> {evt.prizeOrCert}
                        </span>
                      </div>
                    </div>

                    <div className="flex-shrink-0" style={{ minWidth: 205 }}>
                      {renderActionButtons(evt)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

