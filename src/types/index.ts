export interface IUser {
  id: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  email: string;
  phone?: string;
  address?: string;
  role: "patient" | "volunteer" | "admin";
  age?: number;
  gender?: "Male" | "Female" | "Other";
  isBlocked?: boolean;
}

export interface IHelpRequest {
  id: string;
  patient_id: string;
  patientName?: string;
  patientPhone?: string;
  patientAddress?: string;
  latitude: number;
  longitude: number;
  status: "pending" | "assigned" | "completed";
  volunteer_id?: string;
  volunteerName?: string;
  volunteerPhone?: string;
  distance_km?: number;
  created_at?: string;
  updated_at?: string;
}

export interface ICourse {
  courseId?: string;
  id?: string;
  courseName: string;
  trainerId?: string;
  trainer?: string;
  trainerName?: string;
  trainerEmail?: string;
  startDate: string;
  duration: number;
  student_count?: number;
  created_at?: string;
}

export interface ITrainer {
  id: string;
  fullname: string;
  age: number;
  qualifications: string;
  bloodType: string;
  address: string;
  email: string;
  phoneNo: string;
  created_at?: string;
}

export interface IAITriageResult {
  severityLevel: number;
  severityLabel: string;
  requiresAmbulance: boolean;
  immediateFirstAidSteps: string[];
  responderNotes: string[];
  summary: string;
}

export interface IFirstAidGuide {
  topic: string;
  doList?: string[];
  steps?: string[];
  doNotList?: string[];
  emergencySigns?: string[];
  warning?: string;
}

export interface IVolunteerStats {
  volunteerId: string;
  numberOfHelps: number;
  numberOfEnrolledCourses: number;
  lastActive: string | null;
}

export interface IDashboardStats {
  totalUsers: number;
  totalPatients: number;
  totalVolunteers: number;
  totalTrainers: number;
  activeUsers: number;
  blockedUsers: number;
  totalCourses: number;
  totalHelps: number;
  totalActiveVolunteers: number;
}

export interface IGenericResponse<T> {
  success: boolean;
  statusCode: number;
  message?: string;
  data: T;
  meta?: any;
}

export interface IGenericErrorResponse {
  statusCode: number;
  message: string;
  errorMessages?: any;
}
