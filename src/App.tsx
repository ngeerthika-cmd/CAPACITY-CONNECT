import React, { useState } from 'react';
import {
  UserProfile,
  PortalRole,
  Course,
  CertificateRecord,
  PracticalExercise,
  PracticalSubmission,
  DiscussionThread,
  ModerationItem,
} from './types';
import {
  INITIAL_USERS,
  INITIAL_COURSES,
  INITIAL_RESOURCES,
  INITIAL_COMPETENCY_SKILLS,
  INITIAL_OFFICERS_DIRECTORY,
  INITIAL_PRACTICAL_EXERCISES,
  INITIAL_DISCUSSIONS,
  INITIAL_CERTIFICATES,
  INITIAL_MODERATION_ITEMS,
} from './data/mockData';
import { generateCertificateId } from './utils/competency';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { LandingView } from './components/LandingView';
import { TraineeDashboard } from './components/TraineeDashboard';
import { TrainerDashboard } from './components/TrainerDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { CompetencyMappingView } from './components/CompetencyMappingView';
import { CourseCatalogView } from './components/CourseCatalogView';
import { CourseModal } from './components/CourseModal';
import { CertificateVerificationView } from './components/CertificateVerificationView';
import { CertificateModal } from './components/CertificateModal';
import { ResourceLibraryView } from './components/ResourceLibraryView';
import { GlobalSearchView } from './components/GlobalSearchView';
import { PracticalLabView } from './components/PracticalLabView';
import { KnowledgeExchangeView } from './components/KnowledgeExchangeView';
import { OfficerDirectoryView } from './components/OfficerDirectoryView';
import { ApprovalWorkflowView } from './components/ApprovalWorkflowView';
import { CreateCourseModal } from './components/CreateCourseModal';
import { LoginPage } from './components/LoginPage';

export default function App() {
  // Authentication & Role state - Default to null and 'login' so Login Page is shown first!
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [currentRole, setCurrentRole] = useState<PortalRole>('trainee');
  const [currentView, setCurrentView] = useState<string>('login');

  // Core Data States
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [certificates, setCertificates] = useState<CertificateRecord[]>(INITIAL_CERTIFICATES);
  const [practicalExercises, setPracticalExercises] = useState<PracticalExercise[]>(INITIAL_PRACTICAL_EXERCISES);
  const [discussions, setDiscussions] = useState<DiscussionThread[]>(INITIAL_DISCUSSIONS);
  const [moderationItems, setModerationItems] = useState<ModerationItem[]>(INITIAL_MODERATION_ITEMS);

  // Modals state
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<Course | null>(null);
  const [selectedCertificateForModal, setSelectedCertificateForModal] = useState<CertificateRecord | null>(null);
  const [createCourseModalOpen, setCreateCourseModalOpen] = useState(false);

  // Switch Role handler
  const handleSwitchRole = (role: PortalRole) => {
    setCurrentRole(role);
    const preset = INITIAL_USERS[role];
    if (preset) {
      setCurrentUser(preset);
    } else if (currentUser) {
      setCurrentUser({ ...currentUser, role });
    }
    setCurrentView('dashboard');
  };

  // Login handler
  const handleLoginSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setCurrentRole(user.role);
    setCurrentView('dashboard');
  };

  // Logout handler
  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
  };

  // Course Enrollment handler
  const handleEnrollCourse = (courseIdOrCode: string) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id === courseIdOrCode || c.code === courseIdOrCode) {
          return {
            ...c,
            enrolled: true,
            progress: Math.max(c.progress, 15),
          };
        }
        return c;
      })
    );
  };

  // Course Completion & Automatic Certificate Issuance
  const handleCompleteCourse = (courseId: string, score: number) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;

    const certId = generateCertificateId(course.code);
    const newCert: CertificateRecord = {
      certificateId: certId,
      candidateName: currentUser?.name || 'Priya Sharma',
      officerEmail: currentUser?.email || 'priyasharma@imd.gov.in',
      courseCode: course.code,
      courseTitle: course.title,
      department: currentUser?.department || course.department,
      issueDate: new Date().toISOString().split('T')[0],
      score,
      verified: true,
      authorizedSignatory: 'Dr. M. Ravichandran, Secretary MoES',
      accreditationAuthority: 'Mission Karmayogi (NPCSCB Framework)',
    };

    setCertificates((prev) => [newCert, ...prev]);

    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? {
              ...c,
              enrolled: true,
              progress: 100,
              completed: true,
              certificateId: certId,
              certificateDate: newCert.issueDate,
              score,
            }
          : c
      )
    );

    setSelectedCourseForModal(null);
    setSelectedCertificateForModal(newCert);
  };

  // Practical Submission handler
  const handleAddSubmission = (exerciseId: string, sub: PracticalSubmission) => {
    setPracticalExercises((prev) =>
      prev.map((ex) =>
        ex.id === exerciseId
          ? {
              ...ex,
              submissions: [sub, ...ex.submissions],
            }
          : ex
      )
    );
  };

  // Practical Grading handler
  const handleGradeSubmission = (
    exerciseId: string,
    submissionId: string,
    score: number,
    feedback: string
  ) => {
    setPracticalExercises((prev) =>
      prev.map((ex) =>
        ex.id === exerciseId
          ? {
              ...ex,
              submissions: ex.submissions.map((s) =>
                s.id === submissionId
                  ? {
                      ...s,
                      status: 'evaluated',
                      score,
                      feedback,
                    }
                  : s
              ),
            }
          : ex
      )
    );
  };

  // Discussion reply handler
  const handleAddReply = (threadId: string, replyText: string) => {
    const newReply = {
      id: `rep-${Date.now()}`,
      author: currentUser?.name || 'Cadre Officer',
      cadre: currentUser?.title || 'Operational Meteorologist',
      date: 'Just now',
      text: replyText,
    };

    setDiscussions((prev) =>
      prev.map((d) =>
        d.id === threadId
          ? {
              ...d,
              replies: [...d.replies, newReply],
            }
          : d
      )
    );
  };

  // Discussion new thread handler
  const handleNewThread = (
    title: string,
    category: 'COURSE' | 'RESOURCE',
    tag: string,
    question: string
  ) => {
    const newThread: DiscussionThread = {
      id: `disc-${Date.now()}`,
      title,
      category,
      tag,
      author: currentUser?.name || 'Cadre Officer',
      cadre: currentUser?.title || 'Operational Meteorologist',
      date: 'Just now',
      replies: question
        ? [
            {
              id: `rep-${Date.now()}`,
              author: currentUser?.name || 'Cadre Officer',
              cadre: currentUser?.title || 'Author',
              date: 'Just now',
              text: question,
            },
          ]
        : [],
    };

    setDiscussions((prev) => [newThread, ...prev]);
  };

  // Moderation status update
  const handleUpdateModerationStatus = (
    id: string,
    newStatus: 'Approved' | 'Rejected',
    note?: string
  ) => {
    setModerationItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: newStatus,
              reviewerNote: note || item.reviewerNote,
            }
          : item
      )
    );
  };

  // Main View Router
  const renderCurrentView = () => {
    // If explicitly on login view or not logged in on entry, show LoginPage
    if (currentView === 'login' || (!currentUser && (currentView === 'dashboard' || currentView === 'login'))) {
      return (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onExplorePublicPortal={() => setCurrentView('courses')}
        />
      );
    }

    if (!currentUser && currentView === 'landing') {
      return (
        <LandingView
          onOpenAuth={() => setCurrentView('login')}
          onNavigate={setCurrentView}
          onSelectRole={(role) => handleSwitchRole(role)}
          currentUser={currentUser}
        />
      );
    }

    switch (currentView) {
      case 'dashboard':
        if (currentRole === 'admin') {
          return (
            <AdminDashboard
              user={currentUser!}
              courses={courses}
              certificates={certificates}
              onNavigate={setCurrentView}
            />
          );
        } else if (currentRole === 'trainer') {
          return (
            <TrainerDashboard
              user={currentUser!}
              courses={courses}
              practicalExercises={practicalExercises}
              onNavigate={setCurrentView}
              onSelectCourse={(course) => setSelectedCourseForModal(course)}
              onCreateCourseModal={() => setCreateCourseModalOpen(true)}
            />
          );
        } else {
          return (
            <TraineeDashboard
              user={currentUser!}
              courses={courses}
              certificates={certificates}
              onNavigate={setCurrentView}
              onSelectCourse={(course) => setSelectedCourseForModal(course)}
              onViewCertificate={(cert) => setSelectedCertificateForModal(cert)}
            />
          );
        }

      case 'competency':
        return (
          <CompetencyMappingView
            skills={INITIAL_COMPETENCY_SKILLS}
            courses={courses}
            currentUser={currentUser}
            onEnrollCourse={(code) => {
              handleEnrollCourse(code);
              const target = courses.find((c) => c.code === code);
              if (target) setSelectedCourseForModal(target);
            }}
            onNavigateToCourse={(code) => {
              const target = courses.find((c) => c.code === code);
              if (target) setSelectedCourseForModal(target);
            }}
          />
        );

      case 'courses':
        return (
          <CourseCatalogView
            courses={courses}
            certificates={certificates}
            onEnroll={handleEnrollCourse}
            onOpenCourseModal={(course) => setSelectedCourseForModal(course)}
            onViewCertificate={(cert) => setSelectedCertificateForModal(cert)}
          />
        );

      case 'resources':
        return <ResourceLibraryView resources={INITIAL_RESOURCES} />;

      case 'search':
        return (
          <GlobalSearchView
            courses={courses}
            resources={INITIAL_RESOURCES}
            skills={INITIAL_COMPETENCY_SKILLS}
            officers={INITIAL_OFFICERS_DIRECTORY}
            onSelectCourse={(course) => setSelectedCourseForModal(course)}
            onNavigate={setCurrentView}
          />
        );

      case 'verify':
        return (
          <CertificateVerificationView
            certificates={certificates}
            onBack={() => setCurrentView('dashboard')}
          />
        );

      case 'lab':
        return (
          <PracticalLabView
            exercises={practicalExercises}
            currentUser={currentUser}
            onAddSubmission={handleAddSubmission}
            onGradeSubmission={handleGradeSubmission}
            onAddNewExercise={(newEx) => setPracticalExercises((prev) => [newEx, ...prev])}
          />
        );

      case 'forum':
        return (
          <KnowledgeExchangeView
            discussions={discussions}
            currentUser={currentUser}
            onAddReply={handleAddReply}
            onNewThread={handleNewThread}
          />
        );

      case 'directory':
        return <OfficerDirectoryView officers={INITIAL_OFFICERS_DIRECTORY} />;

      case 'approvals':
        return (
          <ApprovalWorkflowView
            items={moderationItems}
            currentUser={currentUser}
            onUpdateStatus={handleUpdateModerationStatus}
          />
        );

      case 'landing':
      default:
        return (
          <LandingView
            onOpenAuth={() => setAuthModalOpen(true)}
            onNavigate={setCurrentView}
            onSelectRole={(role) => handleSwitchRole(role)}
            currentUser={currentUser}
          />
        );
    }
  };

  // If user is unauthenticated or on login view, render the dedicated Single Sign-On Login Page directly!
  if (currentView === 'login' || !currentUser) {
    return (
      <LoginPage
        onLoginSuccess={handleLoginSuccess}
        onExplorePublicPortal={() => {
          setCurrentUser(INITIAL_USERS.trainee);
          setCurrentRole('trainee');
          setCurrentView('courses');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-800 font-sans antialiased selection:bg-amber-300 selection:text-slate-900">
      {/* Official Government Header */}
      <Header
        currentUser={currentUser}
        currentRole={currentRole}
        currentView={currentView}
        onNavigate={setCurrentView}
        onSwitchRole={handleSwitchRole}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {renderCurrentView()}
      </main>

      {/* Official MoES & IMD 4-Column Footer */}
      <Footer />

      {/* Auth Modal with Any-Password access, Eye toggle & Forgot Password */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Course Detail & Learning Player & MCQ Assessment Modal */}
      <CourseModal
        course={selectedCourseForModal}
        certificate={
          selectedCourseForModal
            ? certificates.find((c) => c.courseCode === selectedCourseForModal.code) || null
            : null
        }
        onClose={() => setSelectedCourseForModal(null)}
        onEnroll={handleEnrollCourse}
        onCompleteCourse={handleCompleteCourse}
        onViewCertificate={(cert) => setSelectedCertificateForModal(cert)}
      />

      {/* Certificate Display & Printable Modal */}
      <CertificateModal
        certificate={selectedCertificateForModal}
        onClose={() => setSelectedCertificateForModal(null)}
        onVerifyInPortal={(certId) => {
          setSelectedCertificateForModal(null);
          setCurrentView('verify');
        }}
      />

      {/* Trainer Create Course Modal */}
      <CreateCourseModal
        isOpen={createCourseModalOpen}
        onClose={() => setCreateCourseModalOpen(false)}
        trainerName={currentUser?.name || 'Dr. Soma Sen Roy'}
        onCourseCreated={(newCourse) => {
          setCourses((prev) => [newCourse, ...prev]);
          setSelectedCourseForModal(newCourse);
        }}
      />
    </div>
  );
}
