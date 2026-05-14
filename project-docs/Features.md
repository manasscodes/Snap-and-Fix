# Snap & Fix — Features

> Stack: Expo · TypeScript · Gemma 4 · HuggingFace · NativeWind · Zustand

## MVP (must ship)

### F-01 · Image Capture
Branch: `feature/image-capture`
- expo-camera full screen capture
- expo-image-picker gallery fallback  
- Preview + retake before submit
- Base64 encode for API

### F-02 · Gemma Vision Diagnosis
Branch: `feature/gemma-diagnosis`
- POST image to HF Inference API (gemma-4-E4B-it)
- Strict JSON schema response
- Loading + error handling
- Retry once on parse fail

### F-03 · Severity Routing
Branch: `feature/severity`
- safe_diy → green → show guide
- caution → yellow → show guide + warnings
- call_professional → red → block steps, show reason

### F-04 · Repair Guide
Branch: `feature/repair-guide`
- Numbered step cards from JSON
- Warning callout per step
- Progress tracker
- Mark step complete (tap)

### F-05 · Tools + Cost
Branch: `feature/tools-cost`
- Tool chips (horizontal scroll)
- Cost min–max badge
- Gemma function calling output

### F-06 · API Service Layer
Branch: `feature/api-service`
- /services/gemmaService.ts
- Prompt templates in /constants/prompts.ts
- TypeScript interfaces in /types/repair.ts

## Stretch (if time)

### F-07 · Repair History
- AsyncStorage persist
- Thumbnail + title + date list

### F-08 · Share Guide
- expo-sharing → export steps as text

### F-09 · Voice Readout
- expo-speech reads steps hands-free

## Cut (post-hackathon)
- Video input, auth, cloud sync, notifications