import React, { useState, useMemo, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Joyride, { STATUS } from "react-joyride";
import {
  Rocket,
  Gamepad2,
  Waves,
  ChefHat,
  Building2,
  Music,
  Leaf,
  Code,
  Microscope,
  Palette,
  Zap,
  Globe,
} from "lucide-react";
import { ExplorerHeader } from "../components/ui/career-explorer/explorer-header";
import { ExplorerSearchBar } from "../components/ui/career-explorer/explorer-search-bar";
import { ExplorerFilterTabs } from "../components/ui/career-explorer/explorer-filter-tabs";
import { Sidebar } from "../components/ui/sidebar";
import { UniversalSearch } from "../components/ui/universal-search";
import { AIChatBox } from "../components/ui/ai-chat-box";
import ProtectedRoute from "../components/ProtectedRoute";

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
      boxShadow:
        "0 20px 40px rgba(22, 154, 144, 0.15), 0 0 0 8px rgba(22, 154, 144, 0.05), inset 0 -8px 0 rgba(0, 0, 0, 0.05)",
      maxWidth: "380px",
      position: "relative",
    }}
  >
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
          Skip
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
            }}
          >
            {isLastStep ? "Let's Explore!" : "Next"}
          </button>
        </div>
      </div>
    </div>
  </div>
);

const allCareers = [
  {
    id: "1",
    title: "Astronaut",
    description:
      "Explore the stars, conduct research, and travel beyond Earth.",
    icon: Rocket,
    iconBgColor: "bg-red-100",
    iconColor: "text-red-500",
    category: "Popular Careers",
  },
  {
    id: "2",
    title: "Game Designer",
    description:
      "Create amazing worlds, characters, and stories for video games.",
    icon: Gamepad2,
    iconBgColor: "bg-purple-100",
    iconColor: "text-purple-500",
    category: "Popular Careers",
  },
  {
    id: "3",
    title: "Marine Biologist",
    description:
      "Study ocean life, protect marine ecosystems, and discover new species.",
    icon: Waves,
    iconBgColor: "bg-teal-100",
    iconColor: "text-teal-600",
    category: "Popular Careers",
  },
  {
    id: "4",
    title: "Chef",
    description:
      "Invent delicious recipes, cook amazing food, and run a kitchen.",
    icon: ChefHat,
    iconBgColor: "bg-orange-100",
    iconColor: "text-orange-500",
    category: "Popular Careers",
  },
  {
    id: "5",
    title: "Architect",
    description:
      "Design buildings and spaces where people live, work, and play.",
    icon: Building2,
    iconBgColor: "bg-sky-100",
    iconColor: "text-sky-500",
    category: "Popular Careers",
  },
  {
    id: "6",
    title: "Musician",
    description:
      "Create and perform music, write songs, and inspire with sound.",
    icon: Music,
    iconBgColor: "bg-pink-100",
    iconColor: "text-pink-500",
    category: "Popular Careers",
  },
  {
    id: "7",
    title: "Environmental Scientist",
    description:
      "Protect our planet by studying the environment and finding solutions.",
    icon: Leaf,
    iconBgColor: "bg-green-100",
    iconColor: "text-green-500",
    category: "Popular Careers",
  },
  {
    id: "8",
    title: "Software Developer",
    description:
      "Build apps, websites, and software that solve real-world problems.",
    icon: Code,
    iconBgColor: "bg-indigo-100",
    iconColor: "text-indigo-500",
    category: "Popular Careers",
  },
  {
    id: "9",
    title: "Data Scientist",
    description: "Analyze data, find patterns, and make informed decisions.",
    icon: Microscope,
    iconBgColor: "bg-blue-100",
    iconColor: "text-blue-500",
    category: "New Modules",
  },
  {
    id: "10",
    title: "Graphic Designer",
    description: "Create visual designs, logos, and artwork.",
    icon: Palette,
    iconBgColor: "bg-rose-100",
    iconColor: "text-rose-500",
    category: "New Modules",
  },
  {
    id: "11",
    title: "Electrical Engineer",
    description: "Design and build electrical systems and power solutions.",
    icon: Zap,
    iconBgColor: "bg-yellow-100",
    iconColor: "text-yellow-500",
    category: "New Modules",
  },
  {
    id: "12",
    title: "Travel Blogger",
    description: "Explore the world, share experiences, and inspire others.",
    icon: Globe,
    iconBgColor: "bg-cyan-100",
    iconColor: "text-cyan-600",
    category: "New Modules",
  },
];

export default function CareerExplorer() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Popular Careers");
  const [searchQuery, setSearchQuery] = useState("");
  const [myCareers, setMyCareers] = useState([]);
  const [showNotification, setShowNotification] = useState(false);
  const [addedCareerTitle, setAddedCareerTitle] = useState("");
  const [runTour, setRunTour] = useState(false);

  // 1. JOYRIDE PERSISTENCE & AUTO-START
  useEffect(() => {
    const hasTakenTour = localStorage.getItem("hasTakenTour_/career-explorer");
    if (!hasTakenTour) {
      setRunTour(true);
    }
  }, []);

  const tourSteps = [
    {
      target: ".hidden.md\\:block",
      title: "Discover Your Future",
      content:
        "The Explorer is where you can browse and discover dozens of exciting career paths.",
      placement: "bottom",
    },
    {
      target: ".mt-4.sm\\:mt-6.md\\:mt-8 .relative",
      title: "Search Anything",
      content:
        "Looking for something specific? Just type it in to see if we have a path for it!",
      placement: "bottom",
    },
    {
      target: ".grid-cols-1",
      title: "Career Library",
      content:
        "Click 'View Career Path' to see the learning roadmap, or 'Add' it to your personalized list.",
      placement: "top",
    },
  ];

  const handleJoyrideCallback = (data) => {
    const { status } = data;
    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      localStorage.setItem("hasTakenTour_/career-explorer", "true");
      setRunTour(false);
      // 3. ROUTE TO NEXT PAGE
      if (status === STATUS.FINISHED) {
        navigate("/learning-resources");
      }
    }
  };

  const filteredCareers = useMemo(() => {
    return allCareers.filter((career) => {
      const matchesTab = career.category === activeTab;
      const matchesSearch =
        career.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        career.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  const handleViewCareerPath = (id) => console.log(`View: ${id}`);
  const handleAddToMyCareer = (id, title) => {
    if (!myCareers.includes(id)) {
      setMyCareers([...myCareers, id]);
      setAddedCareerTitle(title);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    }
  };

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
        {showNotification && (
          <div className="fixed top-4 right-4 z-[10001] bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-in slide-in-from-right duration-300">
            <span className="text-sm font-medium">
              ✓ Added to your career path!
            </span>
          </div>
        )}

        <Sidebar />
        <AIChatBox />
        <UniversalSearch onSearch={(q) => console.log(q)} />

        <main className="flex-1 lg:ml-64 p-3 sm:p-4 md:p-6 lg:p-8 transition-all duration-300 ease-in-out">
          <div className="md:hidden flex items-center gap-3 mb-4 pb-4 border-b border-slate-200">
            <div className="flex-1">
              <h1 className="text-lg font-bold text-slate-900">
                Career Explorer
              </h1>
              <p className="text-sm text-slate-600">
                Discover your future career
              </p>
            </div>
          </div>

          <div className="hidden md:block">
            <ExplorerHeader />
          </div>
          <div className="mt-4 sm:mt-6 md:mt-8">
            <ExplorerSearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>

          <div className="mt-4 sm:mt-6">
            <div className="hidden sm:block">
              <ExplorerFilterTabs
                activeTab={activeTab}
                onTabChange={setActiveTab}
              />
            </div>
            <div className="grid grid-cols-3 gap-2 sm:hidden">
              {["Popular Careers", "New Modules", "Quizzes"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-xs font-medium py-2 px-1 rounded-md ${activeTab === tab ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700"}`}
                >
                  {tab === "Popular Careers"
                    ? "Career Paths"
                    : tab === "New Modules"
                      ? "Journey"
                      : "Challenges"}
                </button>
              ))}
            </div>
          </div>

          <section className="mt-4 sm:mt-6 md:mt-8">
            <h3 className="text-xl sm:text-2xl text-gray-700 font-bold mb-4 sm:mb-6">
              {activeTab === "Popular Careers" && "Personalized For You"}
            </h3>

            {filteredCareers.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredCareers.map((career) => (
                  <div
                    key={career.id}
                    className="bg-slate-100 rounded-xl border border-slate-200 p-4 hover:shadow-md transition-shadow"
                  >
                    <div
                      className={`${career.iconBgColor} rounded-lg w-12 h-12 flex items-center justify-center mb-4`}
                    >
                      <career.icon className={`w-6 h-6 ${career.iconColor}`} />
                    </div>
                    <h4 className="text-lg font-semibold text-slate-800 mb-2">
                      {career.title}
                    </h4>
                    <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                      {career.description}
                    </p>
                    <div className="flex flex-col space-y-2">
                      <Link to={`/career-learning-path?id=${career.id}`}>
                        <button className="w-full bg-blue-500 text-white py-2 rounded-lg text-sm font-medium">
                          View Path
                        </button>
                      </Link>
                      <button
                        onClick={() =>
                          handleAddToMyCareer(career.id, career.title)
                        }
                        className="w-full border border-slate-300 text-slate-700 py-2 rounded-lg text-sm font-medium"
                      >
                        Add to My Career
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-slate-600">
                No careers found matching your search.
              </div>
            )}
          </section>
        </main>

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
            options: { zIndex: 10000, overlayColor: "rgba(15, 23, 42, 0.65)" },
            spotlight: { borderRadius: "24px" },
          }}
        />
      </div>
    </ProtectedRoute>
  );
}
