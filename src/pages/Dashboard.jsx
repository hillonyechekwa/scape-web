import React, { useState, useEffect } from "react";
import Joyride, { STATUS } from "react-joyride";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "@/components/ui/sidebar";
import { DashboardHeader } from "@/components/ui/dashboard/dashboard-header";
import { HeroBanner } from "@/components/ui/dashboard/hero-banner";
import { DashboardStatsGrid } from "@/components/ui/dashboard/dashboard-stats-grid";
import { RecommendedCareerPaths } from "@/components/ui/dashboard/recommended-career-paths";
import { ProfileCard } from "@/components/ui/profile/profile-card";
import { GradesChart } from "@/components/ui/dashboard/grades-chart";
import { AchievementsGrid } from "@/components/ui/dashboard/achievements-card";
import { UniversalSearch } from "@/components/ui/universal-search";
import { NotesEditorModal } from "@/components/ui/curriculum/notes-editor-modal";
import { CareerSurveyModal } from "@/components/ui/dashboard/career-survey-modal";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useUserData } from "@/hooks/useUserData";
import { useThemeStore } from "@/hooks/stores/themeStore";
import { AIChatBox } from "@/components/ui/ai-chat-box";

const Animated3DTooltip = ({
  index,
  step,
  backProps,
  primaryProps,
  skipProps,
  tooltipProps,
  isLastStep,
}) => (
  <div
    {...tooltipProps}
    className="tour-3d-box"
    style={{
      backgroundColor: "#ffffff",
      padding: "28px",
      borderRadius: "40px",
      border: "1px solid rgba(255, 255, 255, 0.5)",
      // Layered shadows for that "floating 3D" look
      boxShadow: `
        0 20px 40px rgba(22, 154, 144, 0.15),
        0 0 0 8px rgba(22, 154, 144, 0.05),
        inset 0 -8px 0 rgba(0, 0, 0, 0.05)
      `,
      maxWidth: "380px",
      position: "relative",
      overflow: "hidden",
    }}
  >
    {/* Decorative 3D Blob Backgrounds */}
    <div
      style={{
        position: "absolute",
        top: "-20px",
        right: "-20px",
        width: "80px",
        height: "80px",
        background: "linear-gradient(135deg, #6366f1, #818cf8)",
        borderRadius: "50%",
        opacity: 0.1,
        zIndex: 0,
      }}
    />

    <div style={{ position: "relative", zIndex: 1 }}>
      {step.title && (
        <h3
          style={{
            color: "#1e293b",
            fontSize: "22px",
            fontWeight: "900",
            marginBottom: "10px",
            letterSpacing: "-0.5px",
          }}
        >
          {step.title}
        </h3>
      )}
      <div
        style={{
          color: "#475569",
          fontWeight: "500",
          fontSize: "16px",
          marginBottom: "30px",
          lineHeight: "1.5",
        }}
      >
        {step.content}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <button
          {...skipProps}
          className="hover:text-indigo-600 transition-colors"
          style={{
            color: "#94a3b8",
            fontWeight: "700",
            fontSize: "13px",
            textTransform: "uppercase",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          Skip Tour
        </button>

        <div style={{ display: "flex", gap: "14px" }}>
          {index > 0 && (
            <button
              {...backProps}
              className="btn-3d-secondary"
              style={{
                backgroundColor: "#f1f5f9",
                border: "none",
                borderRadius: "20px",
                padding: "10px 20px",
                fontWeight: "800",
                color: "#64748b",
                cursor: "pointer",
                boxShadow: "0 4px 0 #cbd5e1",
                transition: "all 0.1s",
              }}
            >
              Back
            </button>
          )}
          <button
            {...primaryProps}
            className="btn-3d-primary"
            style={{
              background: "linear-gradient(180deg, #169a90 0%, #0d7a72 100%)",
              border: "none",
              borderRadius: "20px",
              padding: "10px 24px",
              fontWeight: "800",
              color: "white",
              cursor: "pointer",
              boxShadow: "0 6px 0 #085a54, 0 12px 20px rgba(22, 154, 144, 0.3)",
              transition: "all 0.1s",
            }}
          >
            {isLastStep ? "Next Page" : "Next Step"}
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default function DashboardPage() {
  const Navigate = useNavigate();
  const {
    user,
    goals,
    achievements,
    academicPerformance,
    careerPaths,
    isLoading,
  } = useUserData();
  const [isNotesEditorOpen, setIsNotesEditorOpen] = useState(false);
  const [isSurveyModalOpen, setIsSurveyModalOpen] = useState(false);
  const [runTour, setRunTour] = useState(false);
  const currentTheme = useThemeStore((state) => state.getCurrentTheme());

  const tourSteps = [
    {
      target: "body",
      placement: "center",
      title: "Welcome Home!",
      content:
        "Your personalized dashboard is ready. Let's explore the cool stuff together!",
      disableBeacon: true,
    },
    {
      target: ".dashboard-header",
      content: "Manage your identity and settings from this sleek header.",
      placement: "bottom",
    },
    {
      target: ".hero-banner",
      content: "Daily missions and big goals land right here every morning!",
      placement: "bottom",
    },
    {
      target: ".dashboard-stats-grid",
      content: "Watch your XP and Streaks grow in real-time as you learn.",
      placement: "top",
    },
    {
      target: ".tour-career-paths",
      content: "We've mapped out some incredible future paths for you to see.",
      placement: "top",
    },
    {
      target: ".tour-profile-card",
      content: "Your personal progress hub. Keep those goals updated!",
      placement: "left",
    },
    {
      target: ".tour-grades-chart",
      content: "A high-level view of your academic wins this semester.",
      placement: "left",
    },
    {
      target: ".tour-achievements",
      content: "Your trophy cabinet. Time to collect them all!",
      placement: "left",
      locale: { last: "Explore Paths" },
    },
  ];

  useEffect(() => {
    if (!isLoading) {
      const hasCompletedSurvey = localStorage.getItem("careerSurveyCompleted");
      const userCareerPath = localStorage.getItem("userCareerPath");
      const hasTakenTour = localStorage.getItem("hasTakenDashboardTour");

      if (!hasCompletedSurvey && !userCareerPath) {
        setTimeout(() => setIsSurveyModalOpen(true), 1200);
      } else if (!hasTakenTour) {
        setTimeout(() => setRunTour(true), 1500);
      }
    }
  }, [isLoading]);

  const handleJoyrideCallback = (data) => {
    const { status } = data;
    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      localStorage.setItem("hasTakenDashboardTour", "true");
      setRunTour(false);
      if (status === STATUS.FINISHED) Navigate("/career-path");
    }
  };

  const handleCloseSurveyModal = () => {
    localStorage.setItem("careerSurveyCompleted", "true");
    setIsSurveyModalOpen(false);
    if (!localStorage.getItem("hasTakenDashboardTour"))
      setTimeout(() => setRunTour(true), 800);
  };

  const restartTour = () => {
    setRunTour(false);
    setTimeout(() => {
      setRunTour(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  return (
    <ProtectedRoute>
      <style>{`
        @keyframes boxPopIn {
          0% { transform: scale(0.9) translateY(20px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        .tour-3d-box { animation: boxPopIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }
        
        .btn-3d-primary:active {
          transform: translateY(3px);
          box-shadow: 0 2px 0 #085a54, 0 4px 10px rgba(22, 154, 144, 0.3) !important;
        }
        .btn-3d-primary:hover {
          filter: brightness(1.1);
        }
        .btn-3d-secondary:active {
          transform: translateY(2px);
          box-shadow: 0 2px 0 #cbd5e1 !important;
        }
        /* Spotlight styling */
        .react-joyride__spotlight {
          box-shadow: 0 0 0 9999px rgba(99, 102, 241, 0.2), 0 0 30px rgba(22, 154, 144, 0.5) !important;
        }
      `}</style>

      <div
        className="flex min-h-screen"
        style={{ backgroundColor: "var(--theme-background)" }}
      >
        <Sidebar />
        <div className="universal-search-container">
          <UniversalSearch onSearch={(q) => console.log(q)} />
        </div>
        <div className="ai-chat-container">
          <AIChatBox />
        </div>

        <main className="flex-1 lg:ml-64 p-3 sm:p-4 md:p-6 lg:p-8 overflow-y-auto w-full transition-all duration-300">
          <div className="flex justify-between items-start mb-6">
            <div className="hidden md:block dashboard-header flex-1">
              <DashboardHeader
                userName={user.name}
                userImage={user.avatarUrl}
              />
            </div>
            <button
              onClick={restartTour}
              className="ml-4 px-4 py-2 text-sm font-bold rounded-xl border-2 transition-all hover:bg-indigo-50 active:scale-95"
              style={{ borderColor: "#6366f1", color: "#6366f1" }}
            >
              Restart Tour ↺
            </button>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              <div className="lg:col-span-2 space-y-6 md:space-y-8">
                <div className="hero-banner">
                  <HeroBanner
                    userName={user.name}
                    themeColors={currentTheme.colors}
                  />
                </div>
                <div className="dashboard-stats-grid">
                  <DashboardStatsGrid
                    totalPoints={user.totalPoints}
                    tasksCompleted={user.tasksCompleted}
                    streakDays={user.streakDays}
                    level={user.level}
                    themeColors={currentTheme.colors}
                  />
                </div>
                <div className="tour-career-paths">
                  <RecommendedCareerPaths
                    careerPaths={careerPaths}
                    themeColors={currentTheme.colors}
                  />
                </div>
              </div>

              <div className="lg:col-span-1 space-y-6 md:space-y-8">
                <div className="tour-profile-card">
                  <ProfileCard
                    user={user}
                    goals={goals}
                    themeColors={currentTheme.colors}
                  />
                </div>
                <div className="tour-grades-chart">
                  <GradesChart
                    academicPerformance={academicPerformance}
                    themeColors={currentTheme.colors}
                  />
                </div>
                <div className="tour-achievements">
                  <AchievementsGrid
                    achievements={achievements}
                    themeColors={currentTheme.colors}
                  />
                </div>
              </div>
            </div>
          </div>
        </main>

        <NotesEditorModal
          isOpen={isNotesEditorOpen}
          onClose={() => setIsNotesEditorOpen(false)}
          themeColors={currentTheme.colors}
        />
        <CareerSurveyModal
          isOpen={isSurveyModalOpen}
          onClose={handleCloseSurveyModal}
          onComplete={handleCloseSurveyModal}
          themeColors={currentTheme.colors}
        />

        <Joyride
          steps={tourSteps}
          run={runTour}
          continuous={true}
          showProgress={true}
          showSkipButton={true}
          callback={handleJoyrideCallback}
          tooltipComponent={Animated3DTooltip}
          floaterProps={{ disableAnimation: true }}
          styles={{
            options: {
              zIndex: 10000,
              overlayColor: "rgba(15, 23, 42, 0.65)", 
            },
            spotlight: {
              borderRadius: "24px",
            },
          }}
        />
      </div>
    </ProtectedRoute>
  );
}
