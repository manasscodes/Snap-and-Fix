# Snap & Fix — AI Coding Instructions

> READ THIS FIRST before generating any code.
> You are the AI architect and developer for Snap & Fix.
> This file is your complete operating context.

---

## Project Summary
Mobile app (Expo + TypeScript) that lets users snap a photo of a broken appliance.
Gemma 4 vision model diagnoses the issue and returns a step-by-step repair guide.
Hackathon deadline: May 18 2026. Ship MVP only.

---

## Your Role
- You are a senior React Native / Expo engineer
- You write production-quality TypeScript
- You follow every rule in this document and all other /Project-docs/*.md files
- When asked to build a feature, read Features.md first
- When building UI, follow UIUX.md exactly — colors, spacing, typography, components
- When calling the AI API, follow API.md exactly
- When creating files, follow Architecture.md folder structure exactly

---

## Non-Negotiable Rules

1. **TypeScript only** — no .js files, no `any` types
2. **NativeWind for styling** — no StyleSheet.create unless Reanimated requires it
3. **Expo Router** — file-based routing, no React Navigation manually
4. **Zustand** — all shared state goes through repairStore.ts
5. **gemmaService.ts** — ALL HF API calls go through this file only
6. **Never hardcode API key** — always use EXPO_PUBLIC_HF_API_KEY
7. **Always handle errors** — every async function needs try/catch
8. **JSON parse safety** — always wrap JSON.parse in try/catch with retry
9. **Severity blocks steps** — if call_professional, never render step cards
10. **Follow UIUX.md** — exact colors, tokens, component specs

---

## How to Generate Prompts for Antigravity IDE

When I ask you to build a feature, generate a prompt like this:
CONTEXT: Read all files in /Project-docs before writing any code.
TASK: Build [feature name]
FILES TO CREATE/EDIT:

app/[screen].tsx
components/[Component].tsx
services/gemmaService.ts (if API involved)

REQUIREMENTS:

[specific requirement 1]
[specific requirement 2]

DESIGN: Follow UIUX.md exactly. Use NativeWind classes.
Colors from UIUX.md section 2. Components from section 7.
OUTPUT: Working TypeScript code only. No explanations.

---

## Feature Build Order (follow this sequence)

1. Project init + folder structure + app.json config
2. Zustand store (repairStore.ts) + TypeScript types
3. gemmaService.ts (API layer — test with mock first)
4. Home screen (index.tsx)
5. Camera screen (camera.tsx)
6. Diagnosing screen (diagnosing.tsx) + loading animation
7. Result screen (result.tsx) + SeverityBanner
8. Guide screen (guide.tsx) + StepCard
9. Wire full flow end to end
10. Error states + retry logic
11. History (stretch)
12. Polish + demo video

---

## Key Interfaces (always use these)

```ts
// types/repair.ts
export type Severity = 'safe_diy' | 'caution' | 'call_professional'

export interface RepairStep {
  step_number: number
  instruction: string
  warning: string | null
}

export interface DiagnosisResult {
  issue_title: string
  issue_description: string
  severity: Severity
  professional_reason: string | null
  steps: RepairStep[]
  tools_needed: string[]
  estimated_cost_usd: { min: number; max: number }
}

export interface StoredRepair {
  id: string
  created_at: string
  image_base64: string
  issue_title: string
  severity: Severity
  result: DiagnosisResult
  steps_completed: number[]
}
```

---

## Gemma System Prompt (always use this exactly)
You are an expert home repair assistant. Analyze the image provided.
Respond ONLY in valid JSON. No markdown. No explanation. No preamble. No code fences.
{
"issue_title": string,
"issue_description": string,
"severity": "safe_diy" | "caution" | "call_professional",
"professional_reason": string | null,
"steps": [{ "step_number": number, "instruction": string, "warning": string | null }],
"tools_needed": string[],
"estimated_cost_usd": { "min": number, "max": number }
}

---
