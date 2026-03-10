// src/components/ui/ThemeSelector/FloatingHeroSelector.tsx
import React from 'react';
import { useThemeStore, HeroId } from '../../../hooks/stores/themeStore';
import { cn } from '../../../lib/utils';

export const FloatingHeroSelector = () => {
  const { 
    selectedHero, 
    isSelectorOpen, 
    selectHero, 
    resetToDefault,
    toggleSelector,
    getCurrentTheme,
    getAllHeroes 
  } = useThemeStore();
  
  const currentTheme = getCurrentTheme();
  const heroes = getAllHeroes();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      <button
        onClick={toggleSelector}
        className={cn(
          "flex items-center gap-2 px-4 py-3 rounded-full shadow-lg",
          "hover:shadow-xl transition-all duration-300 transform hover:scale-105",
          "text-white font-medium"
        )}
        style={{
          backgroundColor: currentTheme.colors.primary,
          borderColor: currentTheme.colors.secondary,
          borderWidth: '2px'
        }}
      >
        <span className="text-xl">{currentTheme.icon}</span>
        <span className="hidden sm:inline">{currentTheme.name}</span>
        <span className={`transform transition-transform duration-300 ${isSelectorOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>
      
      {/* Hero Selection Panel */}
      {isSelectorOpen && (
        <div 
          className="absolute bottom-full right-0 mb-4 w-72 rounded-xl shadow-2xl p-4 backdrop-blur-sm"
          style={{
            backgroundColor: `${currentTheme.colors.card}CC`, // 80% opacity
            borderColor: currentTheme.colors.border,
            borderWidth: '1px'
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold" style={{ color: currentTheme.colors.foreground }}>
              Choose Theme
            </h3>
            <button
              onClick={toggleSelector}
              className="p-1 rounded-full hover:bg-opacity-20"
              style={{ color: currentTheme.colors.foreground }}
            >
              ✕
            </button>
          </div>
          
          {/* Default Theme Button (Always visible at top) */}
          <button
            onClick={() => {
              resetToDefault();
              toggleSelector();
            }}
            className={cn(
              "w-full flex items-center gap-3 p-3 rounded-lg mb-3 transition-all duration-200",
              "hover:scale-[1.02] active:scale-95",
              selectedHero === 'default' ? 'ring-2 ring-offset-2' : 'opacity-90 hover:opacity-100'
            )}
            style={{
              backgroundColor: selectedHero === 'default' 
                ? 'var(--theme-primary)' 
                : '#3B82F6', // Default blue
              color: 'white',
              borderColor: selectedHero === 'default' 
                ? 'var(--theme-secondary)' 
                : '#10B981', // Default teal
              borderWidth: '2px',
              transform: selectedHero === 'default' ? 'scale(1.02)' : 'scale(1)',
            }}
          >
            <span className="text-xl"></span>
            <div className="flex-1 text-left">
              <div className="font-medium">Default Theme</div>
            </div>
            {selectedHero === 'default' && (
              <span className="text-sm font-bold">✓</span>
            )}
          </button>
          
          <div className="mb-3">
            <div 
              className="text-xs font-medium mb-2 px-1"
              style={{ color: currentTheme.colors.foreground, opacity: 0.7 }}
            >
              Superhero Themes
            </div>
            <div className="grid grid-cols-3 gap-3">
              {heroes
                .filter(hero => hero.id !== 'default') // Filter out default from grid
                .map((hero) => (
                <button
                  key={hero.id}
                  onClick={() => {
                    selectHero(hero.id as HeroId);
                    toggleSelector();
                  }}
                  className={cn(
                    "flex flex-col items-center justify-center p-3 rounded-lg transition-all duration-200",
                    "hover:scale-105 active:scale-95",
                    selectedHero === hero.id ? 'ring-2 ring-offset-2' : 'opacity-90 hover:opacity-100'
                  )}
                  style={{
                    backgroundColor: hero.colors.primary,
                    color: 'white',
                    borderColor: hero.colors.secondary,
                    borderWidth: selectedHero === hero.id ? '2px' : '1px',
                    transform: selectedHero === hero.id ? 'scale(1.05)' : 'scale(1)',
                  }}
                >
                  <span className="text-2xl mb-1">{hero.icon}</span>
                  <span className="text-xs font-medium">{hero.name}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div className="mt-3 pt-3 border-t" style={{ borderColor: currentTheme.colors.border }}>
            <p className="text-xs text-center" style={{ color: currentTheme.colors.foreground, opacity: 0.7 }}>
              {selectedHero === 'default' 
                ? 'Using original app colors' 
                : `Using ${currentTheme.name}'s colors`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};