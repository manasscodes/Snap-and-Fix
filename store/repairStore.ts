import { create } from 'zustand';
import { DiagnosisResult } from '../types/repair';

interface RepairState {
  // State
  selectedImage: string | null;
  diagnosisResult: DiagnosisResult | null;
  loading: boolean;
  error: string | null;
  currentStepIndex: number;
  currentIssueIndex: number;

  // Actions
  setSelectedImage: (imageUri: string | null) => void;
  setDiagnosisResult: (result: DiagnosisResult | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setCurrentIssueIndex: (index: number) => void;
  nextStep: () => void;
  previousStep: () => void;
  resetDiagnosis: () => void;
}

/**
 * Zustand store for managing the repair diagnosis flow.
 * Follows Expo SDK 54 and React 19 best practices.
 */
export const useRepairStore = create<RepairState>((set) => ({
  // Initial State
  selectedImage: null,
  diagnosisResult: null,
  loading: false,
  error: null,
  currentStepIndex: 0,
  currentIssueIndex: 0,

  // Actions
  setSelectedImage: (imageUri) => set({ 
    selectedImage: imageUri,
    error: null 
  }),

  setDiagnosisResult: (result) => set({ 
    diagnosisResult: result,
    loading: false,
    currentStepIndex: 0,
    currentIssueIndex: 0
  }),

  setLoading: (loading) => set({ 
    loading,
    error: null 
  }),

  setError: (error) => set({ 
    error,
    loading: false 
  }),

  setCurrentIssueIndex: (index) => set({
    currentIssueIndex: index,
    currentStepIndex: 0
  }),

  nextStep: () => set((state) => {
    if (!state.diagnosisResult || state.diagnosisResult.issues.length === 0) return state;
    
    const currentIssue = state.diagnosisResult.issues[state.currentIssueIndex];
    if (!currentIssue) return state;

    const maxSteps = currentIssue.repairSteps.length;
    
    if (state.currentStepIndex < maxSteps - 1) {
      return { currentStepIndex: state.currentStepIndex + 1 };
    }
    return state;
  }),

  previousStep: () => set((state) => {
    if (state.currentStepIndex > 0) {
      return { currentStepIndex: state.currentStepIndex - 1 };
    }
    return state;
  }),

  resetDiagnosis: () => set({
    selectedImage: null,
    diagnosisResult: null,
    loading: false,
    error: null,
    currentStepIndex: 0,
    currentIssueIndex: 0,
  }),
}));
