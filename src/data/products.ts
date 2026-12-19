import { site } from './site'

export interface Product {
  id: 'schooldash' | 'collegedash'
  name: string
  status: 'live' | 'soon'
  statusLabel: string
  segment: string
  subtitle: string
  /** Homepage card copy. */
  description: string
  features: string[]
  /** Products page copy. */
  longDescription: string
  capabilities: string[]
  accent: 'sky' | 'violet'
}

export const products: Product[] = [
  {
    id: 'schooldash',
    name: 'SchoolDash',
    status: 'live',
    statusLabel: 'Live',
    segment: 'K-12 Education',
    subtitle: 'Complete School Management System',
    description:
      'Built in-house by BeanBag. SchoolDash helps K-12 schools digitize attendance, academics, exams, fee collection, and parent communication from one unified platform.',
    features: [
      'Student & staff management',
      'Attendance & timetables',
      'Exams & report cards',
      'Fee collection & receipts',
      'Parent-teacher communication',
      'iOS & Android mobile apps',
    ],
    longDescription:
      'A unified cloud platform and mobile suite connecting leadership, faculty, students, and parents across every academic and operational cycle — from initial admissions enquiry to real-time campus oversight.',
    capabilities: [
      'Enquiry-to-enrollment lifecycle',
      'Role-specific web & mobile suites',
      'AI-assisted learning & operational oversight',
      'Real-time alerts, tracking & institutional records',
    ],
    accent: 'sky',
  },
  {
    id: 'collegedash',
    name: 'CollegeDash',
    status: 'soon',
    statusLabel: 'Coming soon',
    segment: 'Higher Education',
    subtitle: 'College ERP & Campus Automation',
    description:
      'Our upcoming all-in-one campus platform designed to streamline college admissions, LMS integration, library management, grievances, and accreditation reporting.',
    features: [
      'Admissions & enrollment',
      'Academics & LMS integration',
      'Library & staff management',
      'Grievance & notice portal',
      'NAAC reporting tools',
      'Student portal & CMS',
    ],
    longDescription:
      'A unified cloud platform built for colleges and higher-education institutions, bringing academic governance, independent departments, faculty, and students onto one connected system across every semester.',
    capabilities: [
      'Admissions, enrollment & student lifecycle',
      'Department, faculty & student web and mobile apps',
      'Semester, elective & examination management',
      'Institutional analytics, placements & accreditation records',
    ],
    accent: 'violet',
  },
]

export const schoolDash = products[0]
export const collegeDash = products[1]

/** Contact page link that pre-selects the CollegeDash Early Access topic. */
export const collegeDashWaitlistHref = '/contact?topic=collegedash'
export const schoolDashHref = site.schoolDashUrl

// Tailwind class names are spelled out in full so the compiler can detect them.
export const accentStyles = {
  sky: {
    text: 'text-sky-300',
    chip: 'border-sky-400/20 bg-sky-400/10 text-sky-300',
    icon: 'bg-sky-400/15 text-sky-300',
    glow: 'bg-sky-500/20',
    hoverBorder: 'hover:border-sky-400/30',
    dot: 'bg-sky-400',
  },
  violet: {
    text: 'text-violet-300',
    chip: 'border-violet-400/20 bg-violet-400/10 text-violet-300',
    icon: 'bg-violet-400/15 text-violet-300',
    glow: 'bg-violet-500/20',
    hoverBorder: 'hover:border-violet-400/30',
    dot: 'bg-violet-400',
  },
} as const
