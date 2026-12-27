export type PortalRole = 'trainee' | 'trainer' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: PortalRole;
  title: string;
  department: string;
  avatarInitials: string;
  verified: boolean;
  qualification?: string;
  experience?: string;
  competencyReadiness?: number;
}

export type CourseLevel = 'Foundation Level' | 'Intermediate Level' | 'Advanced Level';

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface LessonItem {
  id: string;
  title: string;
  duration?: string;
  videoUrl?: string;
  notes?: string;
}

export interface CourseModule {
  id?: string;
  title: string;
  duration: string;
  lessons: (string | LessonItem)[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  level: CourseLevel;
  department: string;
  description: string;
  trainer: {
    name: string;
    designation: string;
    institute: string;
    specialization?: string;
    experienceYears?: number;
  };
  durationHours: number;
  materialsCount: number;
  enrolled: boolean;
  progress: number;
  completed: boolean;
  certificateId?: string;
  certificateDate?: string;
  score?: number;
  completedLessons?: string[];
  modules: CourseModule[];
  quiz: QuizQuestion[];
  learningOutcomes?: string[];
  prerequisites?: string[];
}

export interface UserAccountCredential {
  email: string;
  password: string;
  role: PortalRole;
  profile: UserProfile;
}

export interface ResourceItem {
  id: string;
  code: string;
  title: string;
  type: 'VIDEO' | 'PDF DOCUMENT' | 'PPT SLIDES' | 'TECHNICAL NOTE';
  fileSize: string;
  courseCode: string;
  uploader: string;
  department: string;
  license: string;
  description: string;
}

export interface OfficerDirectoryEntry {
  id: string;
  name: string;
  email: string;
  role: 'Administrator' | 'Department Head' | 'Trainer' | 'Trainee';
  department: string;
  status: 'Verified' | 'Pending Clearance' | 'Suspended';
}

export interface CompetencySkill {
  id: string;
  name: string;
  category: string;
  officerLevel: number; // 1 to 5
  benchmarkLevel: number; // 1 to 5
  gapDelta: string;
  matchedTrainer: string;
  matchedTrainerDetails: string;
  matchPct: number;
  recommendedCourse: string;
  recommendedCourseCode: string;
}

export interface PracticalSubmission {
  id: string;
  officerName: string;
  officerRole: string;
  officerDept: string;
  solutionText: string;
  link?: string;
  status: 'pending' | 'evaluated';
  score?: number;
  feedback?: string;
  submittedAt: string;
}

export interface PracticalExercise {
  id: string;
  code: string;
  title: string;
  domain: string;
  problemStatement: string;
  inputSpecification: string;
  expectedDeliverable: string;
  rubric: string;
  submissions: PracticalSubmission[];
}

export interface DiscussionReply {
  id: string;
  author: string;
  cadre: string;
  date: string;
  text: string;
}

export interface DiscussionThread {
  id: string;
  title: string;
  category: 'COURSE' | 'RESOURCE';
  tag: string;
  author: string;
  cadre: string;
  date: string;
  replies: DiscussionReply[];
}

export interface CertificateRecord {
  certificateId: string;
  candidateName: string;
  officerEmail: string;
  courseCode: string;
  courseTitle: string;
  department: string;
  issueDate: string;
  score: number;
  verified: boolean;
  authorizedSignatory: string;
  accreditationAuthority: string;
}

export interface ModerationItem {
  id: string;
  code: string;
  title: string;
  type: string;
  submittedBy: string;
  date: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  reviewerNote?: string;
}
