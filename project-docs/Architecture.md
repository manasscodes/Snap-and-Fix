# Snap & Fix — System Architecture

## Overview
User Device (Expo RN App)
├── expo-camera / expo-image-picker
│     └── base64 image
├── gemmaService.ts
│     └── POST → HuggingFace Inference API
│              └── google/gemma-4-E4B-it (vision)
│                    └── JSON response
├── Zustand store (repairStore.ts)
│     └── current diagnosis state
└── AsyncStorage
└── repair history + prefs

## Folder Structure
snap-fix/
├── app/
│   ├── _layout.tsx           # root layout + nav
│   ├── index.tsx             # Home
│   ├── camera.tsx            # Camera
│   ├── diagnosing.tsx        # Loading
│   ├── result.tsx            # Diagnosis result
│   ├── guide.tsx             # Step guide
│   └── history.tsx           # History (stretch)
├── components/
│   ├── SeverityBanner.tsx
│   ├── StepCard.tsx
│   ├── ToolChip.tsx
│   ├── CostBadge.tsx
│   ├── QuickAction.tsx
│   └── LoadingOverlay.tsx
├── services/
│   └── gemmaService.ts       # API logic
├── store/
│   └── repairStore.ts        # Zustand
├── types/
│   └── repair.ts             # Interfaces
├── constants/
│   └── prompts.ts            # System prompts
├── hooks/
│   └── useRepairHistory.ts   # AsyncStorage hook
├── Project-docs/             # All .md files
├── .env.local
├── app.json
└── tailwind.config.js

## Data Flow

User captures image
camera.tsx → base64 encode → navigate to /diagnosing
diagnosing.tsx → gemmaService.diagnose(base64)
HF API returns JSON → parse → validate
repairStore.setDiagnosis(result)
if severity = call_professional → navigate /result (danger mode)
else → navigate /result (guide mode)
user taps "Start Repair" → /guide
guide.tsx reads from repairStore
on completion → save to AsyncStorage history


## State Shape (Zustand)
```ts
interface RepairStore {
  currentImage: string | null
  diagnosis: DiagnosisResult | null
  isLoading: boolean
  error: string | null
  completedSteps: number[]
  setImage: (base64: string) => void
  setDiagnosis: (result: DiagnosisResult) => void
  setLoading: (v: boolean) => void
  setError: (msg: string) => void
  markStepComplete: (stepNum: number) => void
  reset: () => void
}
```
