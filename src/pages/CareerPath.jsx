import React, { useState, useEffect } from "react";
import Joyride, { STATUS } from "react-joyride";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "../components/ui/sidebar";
import { CareerPathHeader } from "../components/ui/carreer-path/career-path-header";
import { CareerPathBanner } from "../components/ui/career-path-banner";
import { CareerPathCard } from "../components/ui/carreer-path/career-path-card";
import { AddCareerPathCard } from "../components/ui/carreer-path/add-career-path";
import { UniversalSearch } from "../components/ui/universal-search";
import { AIChatBox } from "../components/ui/ai-chat-box";
import ProtectedRoute from "../components/ProtectedRoute";

/**
 * 3D ANIMATED TOOLTIP COMPONENT
 * Aesthetic: Teal-600, Indigo-500, and 3D Claymorphism
 */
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
      boxShadow: "0 20px 40px rgba(22, 154, 144, 0.15), 0 0 0 8px rgba(22, 154, 144, 0.05), inset 0 -8px 0 rgba(0, 0, 0, 0.05)",
      maxWidth: "380px",
      position: "relative",
    }}
  >
    <div style={{ position: 'relative', zIndex: 1 }}>
      {step.title && (
        <h3 style={{ color: "#1e293b", fontSize: "22px", fontWeight: "900", marginBottom: "10px", letterSpacing: "-0.5px" }}>
          {step.title}
        </h3>
      )}
      <div style={{ color: "#475569", fontWeight: "500", fontSize: "16px", marginBottom: "30px", lineHeight: "1.5" }}>
        {step.content}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button {...skipProps} style={{ color: "#94a3b8", fontWeight: "700", fontSize: "13px", textTransform: "uppercase", background: "none", border: "none", cursor: "pointer" }}>
          Skip
        </button>

        <div style={{ display: "flex", gap: "14px" }}>
          {index > 0 && (
            <button {...backProps} className="btn-3d-secondary" style={{ backgroundColor: "#f1f5f9", border: "none", borderRadius: "20px", padding: "10px 20px", fontWeight: "800", color: "#64748b", cursor: "pointer", boxShadow: "0 4px 0 #cbd5e1" }}>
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
            }}
          >
            {isLastStep ? "Next Destination" : "Next"}
          </button>
        </div>
      </div>
    </div>
  </div>
);

const initialCareerPaths = [
  { id: "1", category: "Scientist", categoryColor: "text-blue-500", title: "Marine Biologist", description: "Explore the mysteries of the deep ocean.", imageUrl: "/marine-biologist.avif?key=marinebiologist", progress: 60 },
  { id: "2", category: "Artist", categoryColor: "text-purple-500", title: "Animator", description: "Bring characters to life.", imageUrl: "/animators.avif?key=animator", progress: 35 },
  { id: "3", category: "Engineer", categoryColor: "text-red-500", title: "Game Developer", description: "Create amazing worlds.", imageUrl: "/game-developer.avif?key=gamedev", progress: 80 },
  { id: "4", category: "Doctor", categoryColor: "text-green-500", title: "Veterinarian", description: "Help sick and injured animals.", imageUrl: "/vet-doctor.avif?key=vet", progress: 15 },
  { id: "5", category: "Creator", categoryColor: "text-orange-500", title: "Chef", description: "Create delicious meals.", imageUrl: "/chef.avif?key=chef", progress: 95 },
  { id: "6", category: "Explorer", categoryColor: "text-teal-500", title: "Astronaut", description: "Explore the vast universe.", imageUrl: "/astronaut.avif?key=astronaut", progress: 45 },
];

export default function CareerPathPage() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [careerPaths, setCareerPaths] = useState(initialCareerPaths);
  const [runTour, setRunTour] = useState(false);

  
  useEffect(() => {
    const hasTakenTour = localStorage.getItem("hasTakenTour_/career-path");
    if (!hasTakenTour) {
      setRunTour(true);
    }
  }, []);

  const tourSteps = [
    {
      target: ".mb-6.sm\\:mb-8.overflow-x-auto",
      title: "Daily Challenges",
      content: "Take the fun quiz daily to sharpen your skills and unlock new paths!",
      placement: "bottom",
    },
    {
      target: ".grid",
      title: "Your Journey",
      content: "These are your active career paths. Track your progress and keep exploring!",
      placement: "top",
    },
    {
      target: ".bg-slate-50", 
      title: "Dream Big!",
      content: "Don't see what you're looking for? Add a custom path to your journey.",
      placement: "left",
    }
  ];

  const handleJoyrideCallback = (data) => {
    const { status } = data;
    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      localStorage.setItem("hasTakenTour_/career-path", "true");
      setRunTour(false);
    
      if (status === STATUS.FINISHED) {
        navigate("/career-explorer"); 
      }
    }
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);
  const handleDelete = (id) => setCareerPaths(careerPaths.filter((path) => path.id !== id));
  const handleExplore = (id) => console.log(`Exploring career path: ${id}`);
  const handleAddMore = () => console.log("Add more career paths");
  const handleQuizClick = () => console.log("Taking the fun quiz");
  const handleSearch = (query) => console.log("Universal search for:", query);

  return (
    <ProtectedRoute>
      <style>{`
        @keyframes boxPopIn {
          0% { transform: scale(0.9) translateY(20px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        .tour-3d-box { animation: boxPopIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .btn-3d-primary:active { transform: translateY(3px); boxShadow: 0 2px 0 #085a54 !important; }
        .btn-3d-secondary:active { transform: translateY(2px); boxShadow: 0 2px 0 #cbd5e1 !important; }
      `}</style>

      <div className="flex min-h-screen bg-slate-200">
        <UniversalSearch onSearch={handleSearch} />
        <Sidebar />
        <AIChatBox />

        <div className="flex-1 lg:ml-64 transition-all duration-300 ease-in-out">
          {isSidebarOpen && (
            <div className="fixed inset-0 z-40 bg-black/10 backdrop-blur-sm md:hidden transition-all duration-300" onClick={closeSidebar} />
          )}

          <main className={`p-3 sm:p-4 md:p-6 lg:p-8 overflow-y-auto w-full min-h-screen transition-all duration-300 ${isSidebarOpen ? "blur-sm pointer-events-none md:blur-0 md:pointer-events-auto" : ""}`}>
            {/* Mobile Header */}
            <div className="md:hidden flex items-center gap-3 mb-4 pb-4 border-b border-slate-200">
              <button onClick={toggleSidebar} className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
                <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="flex-1">
                <h1 className="text-lg font-bold text-slate-900">Career Paths</h1>
                <p className="text-sm text-slate-600">Welcome back, Alex</p>
              </div>
            </div>

            <div className="max-w-6xl mx-auto">
              <div className="hidden md:block">
                <CareerPathHeader userName="Alex" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="flex flex-col gap-1 sm:gap-2">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter text-slate-900">Career Paths</h1>
                  <p className="text-sm sm:text-base text-slate-500">Your journey to a fun future starts here!</p>
                </div>
                <div className="flex h-8 sm:h-9 items-center justify-center rounded-full bg-blue-600/20 px-3 sm:px-4">
                  <p className="text-xs sm:text-sm font-bold text-blue-600">Showing {careerPaths.length} Paths</p>
                </div>
              </div>

              <div className="mb-6 sm:mb-8 overflow-x-auto">
                <CareerPathBanner onQuizClick={handleQuizClick} />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {careerPaths.map((path) => (
                  <CareerPathCard
                    key={path.id}
                    id={path.id}
                    category={path.category}
                    categoryColor={path.categoryColor}
                    title={path.title}
                    description={path.description}
                    imageUrl={path.imageUrl}
                    progress={path.progress}
                    onExplore={() => handleExplore(path.id)}
                    onDelete={handleDelete}
                  />
                ))}
                <AddCareerPathCard onAdd={handleAddMore} />
              </div>
            </div>
          </main>
        </div>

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
            spotlight: { borderRadius: "24px" }
          }}
        />
      </div>
    </ProtectedRoute>
  );
}