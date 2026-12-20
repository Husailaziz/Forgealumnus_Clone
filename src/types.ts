export type MembershipTier = 'Basic' | 'Standard' | 'Professional';

export type DashboardSection =
  | 'dashboard'
  | 'my-activity'
  | 'leaderboard'
  | 'events'
  | 'college-events'
  | 'resume-builder'
  | 'portfolio-builder'
  | 'compiler'
  | 'courses'
  | 'higher-education'
  | 'appointments'
  | 'my-calendar'
  | 'career-hub'
  | 'college-career-hub'
  | 'entrepreneurship'
  | 'membership'
  | 'profile';

export type AuthRoute = 'login' | 'register' | 'forgot-password';

export interface StudentProfile {
  id: string;
  membershipId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  college: string;
  degree: string;
  branch: string;
  yearLabel: string;
  graduationYear: string;
  plan: MembershipTier;
  referredBy: string;
  skills: string[];
  bio: string;
  linkedinUrl: string;
  githubUrl: string;
  resumeName: string;
  selectedMentorId?: string;
}

export interface JobItem {
  id: string;
  title: string;
  company: string;
  companyTag: string;
  type: 'Internship' | 'Full-Time' | 'Part-Time';
  mode: 'Remote' | 'Hybrid' | 'On-Site';
  location: string;
  compensation: string;
  deadline: string;
  skills: string[];
  applicantsCount: number;
  description: string;
  campusOnly?: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  category:
    | 'Hackathon'
    | 'Code-a-thon'
    | 'Ideathon'
    | 'Workshop'
    | 'Networking'
    | 'Panel Discussion';
  date: string;
  time: string;
  venue: string;
  mode: 'Online' | 'Offline' | 'Hybrid';
  seatsLeft: number;
  prizeOrCert: string;
  host: string;
  description: string;
  imageAccent: string;
  imageUrl?: string;
  attendedDate?: string;
  isoDate?: string;
  startTime?: string;
  price?: string;
  totalSeats?: number;
  registrationClosed?: boolean;
  campusOnly?: boolean;
}

export interface MentorItem {
  id: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  experience: string;
  rating: number;
  sessionsCompleted: number;
  topics: string[];
  nextSlot: string;
  bio: string;
}

export interface CourseItem {
  id: string;
  title: string;
  instructor: string;
  category: string;
  duration: string;
  lessons: number;
  progress: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
}

export interface ApplicationRecord {
  id: string;
  kind: 'Job' | 'Event' | 'Mentorship';
  targetId: string;
  title: string;
  name: string;
  organization: string;
  dateTime: string;
  status: 'Under Review' | 'Shortlisted' | 'Registered' | 'Confirmed';
  details: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
}
