import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  CreditCard,
  FileText,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/mockData';
import { ApplicationRecord, MembershipTier, StudentProfile } from '../types';
import { ForgeLogo } from './ForgeLogo';

interface ApplicationsSectionProps {
  applications: ApplicationRecord[];
  onWithdraw: (id: string) => void;
}

export const ApplicationsSection: React.FC<ApplicationsSectionProps> = ({
  applications,
  onWithdraw,
}) => {
  const [filter, setFilter] = useState<'All' | ApplicationRecord['kind']>('All');

  const items = applications.filter((a) => filter === 'All' || a.kind === filter);

  const badgeClass = (status: ApplicationRecord['status']) => {
    switch (status) {
      case 'Shortlisted':
      case 'Confirmed':
        return 'bg-success-subtle text-success';
      case 'Registered':
        return 'bg-primary-subtle text-primary';
      default:
        return 'bg-warning-subtle text-warning';
    }
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h4 className="mb-1 fw-semibold text-uppercase" style={{ fontSize: 16 }}>
            My Applications & Registrations
          </h4>
          <p className="text-muted small mb-0">
            Track job applications, hackathon passes, and 1:1 mentorship bookings
          </p>
        </div>
        <span className="bg-member">{applications.length} Total</span>
      </div>

      <div className="d-flex gap-2 mb-4 flex-wrap">
        {(['All', 'Job', 'Event', 'Mentorship'] as const).map((f) => (
          <button
            key={f}
            type="button"
            className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-light border'}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="card mb-0">
        <div className="card-body">
          {items.length === 0 ? (
            <div className="text-center py-5 text-muted">
              No records in this category yet.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Type</th>
                    <th>Title</th>
                    <th>Organization</th>
                    <th>Submitted</th>
                    <th>Status</th>
                    <th>Details</th>
                    <th className="text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <span className="badge bg-primary-subtle text-primary">{item.kind}</span>
                      </td>
                      <td className="fw-semibold">{item.title}</td>
                      <td className="text-muted">{item.organization}</td>
                      <td className="small text-muted">{item.dateTime}</td>
                      <td>
                        <span className={`badge ${badgeClass(item.status)}`}>{item.status}</span>
                      </td>
                      <td className="small text-muted">{item.details || '—'}</td>
                      <td className="text-end">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => onWithdraw(item.id)}
                          title="Withdraw"
                        >
                          <Trash2 size={14} />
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
};

interface MembershipSectionProps {
  student: StudentProfile;
  onUpgradePlan: (plan: MembershipTier) => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({
  student,
  onUpgradePlan,
}) => {
  const [checkoutPlan, setCheckoutPlan] = useState<(typeof MEMBERSHIP_PLANS)[number] | null>(
    null
  );
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');

  const handleApplyCoupon = () => {
    if (!checkoutPlan) return;
    if (couponCode.trim().toUpperCase() === 'FORGE20') {
      const d = Math.round(checkoutPlan.price * 0.2);
      setDiscount(d);
      setCouponMsg('Coupon FORGE20 applied (20% student discount)');
    } else {
      setDiscount(0);
      setCouponMsg('Try code FORGE20 for 20% off.');
    }
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h4 className="mb-1 fw-semibold text-uppercase" style={{ fontSize: 16 }}>
            Membership & Billing
          </h4>
          <p className="text-muted small mb-0">
            Active Membership ID: <strong>{student.membershipId}</strong> · Current Plan:{' '}
            <span className="bg-member">{student.plan}</span>
          </p>
        </div>
      </div>

      <div className="row g-4">
        {MEMBERSHIP_PLANS.map((plan) => {
          const isCurrent = student.plan === plan.name;
          const isPopular = plan.name === 'Professional';
          return (
            <div key={plan.name} className="col-lg-4">
              <div
                className={`card h-100 mb-0 ${
                  isPopular ? 'bg-primary text-white' : 'custom-card'
                }`}
              >
                <div className="card-body d-flex flex-column justify-content-between p-4">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span
                        className={`badge text-uppercase ${
                          isPopular ? 'bg-member' : 'bg-primary-subtle text-primary'
                        }`}
                      >
                        {plan.name}
                      </span>
                      {isCurrent && (
                        <span className="badge bg-success text-white">Active Plan</span>
                      )}
                    </div>

                    <h3 className={`fw-bold mb-1 ${isPopular ? 'text-white' : 'text-primary'}`}>
                      {plan.priceLabel}
                    </h3>
                    <p
                      className={`small mb-4 ${
                        isPopular ? 'text-white-50' : 'text-muted'
                      }`}
                    >
                      {plan.tagline}
                    </p>

                    <ul className="list-unstyled vstack gap-2 small mb-4">
                      {plan.features.map((feat) => (
                        <li key={feat} className="d-flex align-items-start gap-2">
                          <Check
                            size={16}
                            className={isPopular ? 'text-secondary flex-shrink-0' : 'text-primary flex-shrink-0'}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {isCurrent ? (
                    <button type="button" className="btn btn-done w-100" disabled>
                      <CheckCircle2 size={15} className="me-1" /> Current Plan
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={`btn w-100 ${isPopular ? 'btn-gold' : 'btn-primary'}`}
                      onClick={() => {
                        if (plan.price === 0) {
                          onUpgradePlan(plan.name);
                        } else {
                          setCheckoutPlan(plan);
                          setCouponCode('');
                          setDiscount(0);
                          setCouponMsg('');
                        }
                      }}
                    >
                      {plan.price === 0 ? 'Switch to Basic' : `Upgrade to ${plan.name}`}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Invoice Modal matching Forge Alumnus register payment modal */}
      {checkoutPlan && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          tabIndex={-1}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-semibold d-flex align-items-center gap-2">
                  <CreditCard size={18} className="text-primary" /> PAYMENT
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setCheckoutPlan(null)}
                />
              </div>
              <div className="modal-body">
                <div className="invoice-box">
                  <table>
                    <tbody>
                      <tr>
                        <td className="pb-3">
                          <ForgeLogo variant="wordmark-dark" height={30} />
                        </td>
                        <td className="pb-3 text-end small text-muted">27-11-2026</td>
                      </tr>
                      <tr className="heading">
                        <td>Enter Coupon Code</td>
                        <td></td>
                      </tr>
                      <tr>
                        <td className="py-2 pe-2">
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Try FORGE20"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                          />
                          {couponMsg && (
                            <div className="small text-primary mt-1">{couponMsg}</div>
                          )}
                        </td>
                        <td className="py-2 text-end align-top">
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={handleApplyCoupon}
                          >
                            Apply
                          </button>
                        </td>
                      </tr>
                      <tr className="heading">
                        <td>Item</td>
                        <td className="text-end">Price</td>
                      </tr>
                      <tr className="item">
                        <td>{checkoutPlan.name} Membership (1 Year)</td>
                        <td className="text-end">INR {checkoutPlan.price}</td>
                      </tr>
                      <tr className="item">
                        <td>Discount</td>
                        <td className="text-end text-success">- INR {discount}</td>
                      </tr>
                      <tr className="total">
                        <td>Total</td>
                        <td className="text-end text-primary">
                          INR {Math.max(0, checkoutPlan.price - discount)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setCheckoutPlan(null)}
                >
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    onUpgradePlan(checkoutPlan.name);
                    setCheckoutPlan(null);
                  }}
                >
                  Proceed To Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface ProfileSectionProps {
  student: StudentProfile;
  onUpdateProfile: (updated: StudentProfile) => void;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  student,
  onUpdateProfile,
}) => {
  const [form, setForm] = useState<StudentProfile>(student);
  const [newSkill, setNewSkill] = useState('');
  const [savedToast, setSavedToast] = useState(false);

  const initials = `${form.firstName.charAt(0)}${form.lastName.charAt(0)}`.toUpperCase();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(form);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const addSkill = () => {
    const s = newSkill.trim();
    if (!s || form.skills.includes(s)) return;
    setForm({ ...form, skills: [...form.skills, s] });
    setNewSkill('');
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h4 className="mb-1 fw-semibold text-uppercase" style={{ fontSize: 16 }}>
            Student Profile & Resume
          </h4>
          <p className="text-muted small mb-0">
            Keep your academic profile and skills updated for recruiter shortlisting
          </p>
        </div>
        {savedToast && (
          <span className="badge bg-success py-2 px-3">Profile Updated Successfully</span>
        )}
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card profile-card text-center mb-4">
            <div className="bg-primary p-4 text-white">
              <div
                className="rounded-circle avatar-title border border-4 border-white mx-auto mb-3"
                style={{ width: 82, height: 82, fontSize: 26 }}
              >
                {initials}
              </div>
              <h5 className="text-white fw-semibold mb-1">
                {form.firstName} {form.lastName}
              </h5>
              <span className="bg-member">{form.membershipId}</span>
            </div>
            <div className="card-body">
              <div className="small text-muted mb-2">{form.college}</div>
              <div className="small fw-medium mb-3">
                {form.degree} · {form.branch} ({form.graduationYear})
              </div>
              <div className="p-3 rounded bg-light text-start small">
                <div className="fw-semibold mb-1 d-flex align-items-center gap-2">
                  <FileText size={15} className="text-primary" /> Resume Attached
                </div>
                <div className="text-muted text-truncate">{form.resumeName}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card mb-0">
            <div className="card-body">
              <form onSubmit={handleSave}>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <label className="form-label small fw-medium">First Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label small fw-medium">Last Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label small fw-medium">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label small fw-medium">Phone</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-medium">College / Institute</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.college}
                      onChange={(e) => setForm({ ...form, college: e.target.value })}
                    />
                  </div>
                  <div className="col-sm-4">
                    <label className="form-label small fw-medium">Degree</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.degree}
                      onChange={(e) => setForm({ ...form, degree: e.target.value })}
                    />
                  </div>
                  <div className="col-sm-5">
                    <label className="form-label small fw-medium">Branch</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.branch}
                      onChange={(e) => setForm({ ...form, branch: e.target.value })}
                    />
                  </div>
                  <div className="col-sm-3">
                    <label className="form-label small fw-medium">Graduation Year</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.graduationYear}
                      onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-medium">Bio</label>
                    <textarea
                      className="form-control"
                      rows={2}
                      value={form.bio}
                      onChange={(e) => setForm({ ...form, bio: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-medium">Skills</label>
                    <div className="d-flex flex-wrap gap-2 mb-2">
                      {form.skills.map((skill) => (
                        <span
                          key={skill}
                          className="badge bg-primary-subtle text-primary d-inline-flex align-items-center gap-1 py-2 px-2"
                        >
                          {skill}
                          <button
                            type="button"
                            className="btn btn-link p-0 text-primary"
                            onClick={() =>
                              setForm({
                                ...form,
                                skills: form.skills.filter((s) => s !== skill),
                              })
                            }
                          >
                            <X size={12} />
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="input-group input-group-sm" style={{ maxWidth: 320 }}>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Add skill (e.g. Docker)"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                      />
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={addSkill}
                      >
                        <Plus size={14} /> Add
                      </button>
                    </div>
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-medium">
                      Resume File (.pdf)
                    </label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="form-control form-control-sm"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setForm({ ...form, resumeName: file.name });
                      }}
                    />
                  </div>
                </div>

                <div className="mt-4 text-end">
                  <button type="submit" className="btn btn-primary px-4">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
