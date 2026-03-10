// Create a new file: components/ui/career-survey-modal.jsx
import React, { useState, useEffect } from "react";
import { X, ChevronRight, Target, Search, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
// import { Button } from "../button";

export const CareerSurveyModal = ({ isOpen, onClose, themeColors }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState(null);
  const [careerInput, setCareerInput] = useState("");
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [animateIn, setAnimateIn] = useState(false);
  const navigate = useNavigate();

  const careerOptions = [
    { id: 1, title: "Software Engineering", description: "Build applications and systems" },
    { id: 2, title: "Data Science", description: "Analyze and interpret complex data" },
    { id: 3, title: "UX/UI Design",  description: "Create intuitive user experiences" },
    { id: 4, title: "Digital Marketing", description: "Promote brands online" },
    { id: 5, title: "Cybersecurity", description: "Protect digital assets" },
    { id: 6, title: "Business Analytics", description: "Drive business decisions with data" },
    { id: 7, title: "Product Management", description: "Lead product development" },
    { id: 8, title: "Artificial Intelligence", description: "Develop intelligent systems" },
  ];

  useEffect(() => {
    if (isOpen) {
      // Small delay for animation
      setTimeout(() => setAnimateIn(true), 50);
    } else {
      setAnimateIn(false);
    }
  }, [isOpen]);

  const handleSubmit = () => {
    if (currentStep === 1 && selectedOption === "yes") {
      // Store the career path in localStorage or send to backend
      localStorage.setItem("userCareerPath", careerInput);
      navigate("/career-learning-path");
      onClose();
    } else if (currentStep === 2 && selectedCareer) {
      // Store selected career
      localStorage.setItem("userCareerPath", selectedCareer.title);
      navigate("/curriculum");
      onClose();
    }
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    if (option === "yes") {
      setCurrentStep(1.5); // Show input step
    } else if (option === "no") {
      setCurrentStep(2); // Show career selection
    }
  };

  const handleBack = () => {
    if (currentStep === 1.5) {
      setCurrentStep(1);
      setSelectedOption(null);
    } else if (currentStep === 2) {
      setCurrentStep(1);
      setSelectedOption(null);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Blur backdrop only */}
      <div 
        className={`fixed inset-0 z-50 backdrop-blur-sm transition-opacity duration-500 ${
          animateIn ? "opacity-100" : "opacity-0"
        }`}
        style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        onClick={(e) => {
          if (e.target === e.currentTarget && currentStep === 1) {
            onClose();
          }
        }}
      />
      
      {/* Modal container - NOT blurry */}
      <div 
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-500 ${
          animateIn ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        {/* Modal content - SOLID BACKGROUND */}
        <div 
          className="relative w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
          style={{ 
            backgroundColor: "#FFFFFF", // Solid white background
            border: `1px solid ${themeColors.border || '#E5E7EB'}`
          }}
        >
          {/* Close button - only visible on first step */}
          {currentStep === 1 && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full transition-all hover:scale-110 hover:bg-gray-100"
              style={{ 
                backgroundColor: "rgba(0, 0, 0, 0.05)",
                color: themeColors.foreground || '#1F2937'
              }}
            >
              <X size={20} />
            </button>
          )}

          {/* Modal header - Solid background */}
          <div 
            className="p-8 text-center relative overflow-hidden"
            style={{ backgroundColor: themeColors.primary ? themeColors.primary + "10" : '#F3F4F6' }}
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
              style={{ backgroundColor: themeColors.primary || '#3B82F6' }}
            />
            <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full opacity-5"
              style={{ backgroundColor: themeColors.primary || '#3B82F6' }}
            />

            <div className="relative z-10">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ backgroundColor: themeColors.primary ? themeColors.primary + "20" : '#EFF6FF' }}
              >
                <Target size={28} style={{ color: themeColors.primary || '#3B82F6' }} />
              </div>
              
              <h2 className="text-2xl font-bold mb-2"
                style={{ color: themeColors.foreground || '#1F2937' }}
              >
                {currentStep === 1 && "Career Path Discovery"}
                {currentStep === 1.5 && "Tell us about your path"}
                {currentStep === 2 && "Explore Career Options"}
              </h2>
              
              <p className="text-sm opacity-70"
                style={{ color: themeColors.foreground || '#4B5563' }}
              >
                {currentStep === 1 && "Help us personalize your learning journey"}
                {currentStep === 1.5 && "Enter your desired career path"}
                {currentStep === 2 && "Select a career that interests you"}
              </p>
            </div>
          </div>

          {/* Modal body - Solid white background */}
          <div className="p-8 bg-white">
            {/* Step 1: Initial question */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <p className="text-lg text-center font-medium text-gray-900">
                    Do you already have a career path in mind?
                  </p>
                  
                  <div className="grid gap-3">
                    <button
                      onClick={() => handleOptionSelect("yes")}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 flex items-center justify-between group bg-white ${
                        selectedOption === "yes" ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                       
                        <div className="text-left">
                          <p className="font-medium text-gray-900">Yes, I have a path</p>
                          <p className="text-xs text-gray-500">I know what I want to pursue</p>
                        </div>
                      </div>
                      <ChevronRight size={20} className="text-gray-400 group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    <button
                      onClick={() => handleOptionSelect("no")}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 flex items-center justify-between group bg-white ${
                        selectedOption === "no" ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                       
                        <div className="text-left">
                          <p className="font-medium text-gray-900">No, I'm exploring</p>
                          <p className="text-xs text-gray-500">Help me discover options</p>
                        </div>
                      </div>
                      <ChevronRight size={20} className="text-gray-400 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1.5: Career input */}
            {currentStep === 1.5 && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <button
                      onClick={handleBack}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <ChevronRight size={16} className="rotate-180" />
                      Back
                    </button>
                    <span className="text-xs px-3 py-1 rounded-full bg-blue-50 text-blue-600">
                      Step 1 of 2
                    </span>
                  </div>
                  
                  <p className="text-lg font-medium mb-4 text-gray-900">
                    What career path are you pursuing?
                  </p>
                  
                  <div className="relative">
                    <Search 
                      size={20} 
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      value={careerInput}
                      onChange={(e) => setCareerInput(e.target.value)}
                      placeholder="e.g., Frontend Developer, Data Analyst, Product Designer..."
                      className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
                    />
                  </div>
                  
                  <div className="flex gap-2 flex-wrap mt-4">
                    {["Software Engineer", "Data Scientist", "UX Designer", "Digital Marketer"].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setCareerInput(tag)}
                        className="px-3 py-1.5 text-sm rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all hover:scale-105"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={handleSubmit}
                  disabled={!careerInput.trim()}
                  className={`w-full py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                    careerInput.trim() 
                      ? "bg-blue-600 text-white hover:bg-blue-700 hover:scale-[1.02]" 
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  Continue to Learning Path
                  <Sparkles size={18} />
                </button>
              </div>
            )}

            {/* Step 2: Career selection */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <button
                      onClick={handleBack}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <ChevronRight size={16} className="rotate-180" />
                      Back
                    </button>
                    <span className="text-xs px-3 py-1 rounded-full bg-blue-50 text-blue-600">
                      Step 2 of 2
                    </span>
                  </div>
                  
                  <p className="text-lg font-medium mb-4 text-gray-900">
                    Which career interests you?
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-2">
                    {careerOptions.map((career) => (
                      <button
                        key={career.id}
                        onClick={() => setSelectedCareer(career)}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 text-left group bg-white ${
                          selectedCareer?.id === career.id 
                            ? "border-blue-500 scale-[1.02]" 
                            : "border-gray-200 hover:border-gray-300 hover:scale-[1.01]"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="text-2xl">{career.icon}</div>
                          <div>
                            <p className="font-medium text-sm mb-1 text-gray-900">
                              {career.title}
                            </p>
                            <p className="text-xs text-gray-500">
                              {career.description}
                            </p>
                          </div>
                        </div>
                        {selectedCareer?.id === career.id && (
                          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                            <span className="text-xs font-medium text-blue-600">
                              Selected
                            </span>
                            <div className="w-6 h-6 rounded-full flex items-center justify-center bg-blue-600">
                              <ChevronRight size={14} className="text-white" />
                            </div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={handleSubmit}
                  disabled={!selectedCareer}
                  className={`w-full py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                    selectedCareer 
                      ? "bg-blue-600 text-white hover:bg-blue-700 hover:scale-[1.02]" 
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  Explore Curriculum
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>

          {/* Progress dots */}
          <div className="px-8 pb-6 flex items-center justify-center gap-2 bg-white">
            {[1, 2].map((step) => (
              <div
                key={step}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentStep === step || (currentStep === 1.5 && step === 1) 
                    ? "scale-125 bg-blue-600" 
                    : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};