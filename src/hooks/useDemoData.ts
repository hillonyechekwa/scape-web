import { useData } from '../contexts/DataContext';

export const useDemoData = () => {
  const contextData = useData();
  
  return {
    // Context data (mutable)
    ...contextData,
    
    // Static demo data (immutable)

    // Helper methods for demo data management
    refreshData: contextData.generateNewDemoData,
    resetData: contextData.resetDemoData,
    refreshUserProgress: contextData.regenerateUserProgress,
  };
};