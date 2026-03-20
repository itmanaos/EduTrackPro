
export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  SECURITY = 'SECURITY',
  STUDENT = 'STUDENT'
}

export enum AttendanceStatus {
  PRESENT = 'PRESENTE',
  ABSENT = 'AUSENTE',
  LATE = 'ATRASADO',
  EARLY_EXIT = 'SAIDA_CEDO'
}

export type StudentStatus = 'NA_ESCOLA' | 'EM_SALA' | 'SAIDA' | 'ATIVO' | 'INATIVO' | 'ATRASO' | 'AUSENTE';

export interface Student {
  id: string;
  name: string;
  classId: string;
  photoUrl: string;
  status: StudentStatus;
  lastAccess: string;
  birthday?: string; // Format: YYYY-MM-DD
  guardianName?: string;
  guardianPhone?: string;
  guardianEmail?: string;
  lastUpdated?: string;
  updatedBy?: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  email: string;
  photoUrl?: string;
  classes?: string[];
}

export interface Classroom {
  id: string;
  name: string;
  capacity: number;
  currentCount: number;
  teacherId: string;
  subject: string;
  startTime?: string; // e.g., "08:00"
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  scheduledFor: string;
  category: 'EVENT' | 'URGENT' | 'GENERAL';
}

export interface EmergencyAlert {
  id: string;
  title: string;
  message: string;
  type: 'CRITICAL' | 'URGENT' | 'INFO';
  timestamp: string;
  target: 'ALL' | 'TEACHERS' | 'PARENTS';
}

export interface MenuDay {
  day: string;
  mainDish: string;
  side: string;
  dessert: string;
}

export interface Grade {
  studentId: string;
  subject: string;
  value: number;
  date: string;
  type: 'EXAM' | 'PROJECT' | 'PARTICIPATION';
}

export interface PedagogicalObservation {
  id: string;
  studentId: string;
  teacherId: string;
  content: string;
  date: string;
  category: 'BEHAVIOR' | 'ACADEMIC' | 'ATTENDANCE';
}

export interface PedagogicalProject {
  id: string;
  title: string;
  type: 'READING' | 'MATH' | 'SCIENCE' | 'CULTURAL' | 'TUTORING';
  status: 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  coordinatorId: string;
  startDate: string;
  endDate: string;
  description: string;
  plan: string;
  executionReport?: string;
  results?: string;
  participantsCount: number;
}

export interface PedagogicalFollowUp {
  id: string;
  studentId: string;
  date: string;
  action: string;
  outcome: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
  responsibleId: string;
}

export interface WeatherData {
  temp: number;
  condition: string;
  forecast: { day: string; temp: number; condition: string }[];
}

export interface ClassDiaryEntry {
  id: string;
  classId: string;
  date: string;
  subject: string;
  observation: string;
  attendance: {
    studentId: string;
    status: AttendanceStatus;
  }[];
}
