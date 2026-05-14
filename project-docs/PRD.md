# Snap & Fix — Product Requirements Document (PRD)

> Hackathon: Gemma 4 Good Hackathon (Kaggle)
> Deadline: May 18, 2026
> Team name : Gemma Duo
> Team members: Manas Kolaskar · Manav Shirali
> IDE: Antigravity (AI Agentic)
> Package Manager: npm

---

## 1. Project Overview

**Project Name:** Snap & Fix

**Tagline:** Point. Snap. Fix.

**One-liner:** A multimodal AI-powered mobile repair assistant that diagnoses broken household appliances from a photo and generates a safe, beginner-friendly step-by-step repair guide.

---

## 2. Problem Statement

When household appliances break, homeowners face two bad options:
- Pay expensive professionals for simple, fixable issues
- Struggle through confusing text-only manuals with no visual context

**Key facts:**
- 50%+ users already attempt AI for home repair problems
- Text chatbots fail because they cannot see the physical issue
- Rural and low-income users globally have no access to affordable repair professionals
- Wrong DIY attempts on electrical/gas appliances cause injury and property damage

**Root cause:** No accessible, visual, safety-aware repair tool exists for everyday people.

---

## 3. Solution

**Snap & Fix** is an offline-first multimodal mobile app powered by Gemma 4.

User snaps a photo of anything broken — appliance, pipe, fuse box, furniture.
Gemma 4 vision analyzes the image and returns a full structured repair response:

- What is broken and why (plain English)
- Safety classification — DIY safe / Caution / Call a professional
- Step-by-step beginner-friendly repair guide
- Exact tools needed
- Estimated cost range
- Clear danger warnings per step

No account. No internet required for core flow. Works anywhere in the world.

---

## 4. Target Users

| Persona | Description |
|---|---|
| Primary | Homeowner / renter, 22–40yo, limited repair experience |
| Secondary | Users in rural or semi-urban areas (India, Africa, SEA) with no professional access |
| Edge | Elderly users who cannot physically visit a repair shop |

**Primary persona:**
Riya, 27, renter in Pune. Her washing machine is making a grinding noise.
She has zero repair knowledge and cannot afford a technician visit.
She opens Snap & Fix, snaps a photo, and gets a clear 5-step fix in 30 seconds.

---

## 5. Hackathon Judging Alignment

| Criterion | How Snap & Fix addresses it |
|---|---|
| Uses Gemma 4 | Core model: google/gemma-4-E4B-it via HuggingFace Inference API |
| Multimodal | Image input → Gemma vision → structured diagnosis |
| Agentic workflow | Native function calling: list_tools, estimate_cost, check_danger |
| Real-world impact | Global Resilience track — offline-first, safety-aware, accessible globally |
| Technical depth | JSON schema output, severity routing, token budget control, fallback handling |
| Social good | Saves money, prevents injury, empowers non-technical users worldwide |

---

## 6. Core Features (MVP)

### F-01 · Image Capture
User captures photo via camera or selects from gallery.
Image is previewed before submission.

### F-02 · Gemma Vision Diagnosis
Image sent to Gemma 4 via HuggingFace Inference API.
Model returns structured JSON: issue title, description, severity, steps, tools, cost.

### F-03 · Severity Classification + Danger Routing
Three severity levels drive the entire UX:
- `safe_diy` → Green → show full guide
- `caution` → Yellow → show guide with warnings highlighted
- `call_professional` → Red → block steps, show danger reason, suggest calling help

### F-04 · Step-by-Step Repair Guide
Numbered step cards rendered from Gemma JSON.
Each step has instruction text and optional warning callout.
Progress tracker shown.

### F-05 · Tools Needed + Cost Estimate
Tools displayed as chips below diagnosis.
Cost shown as min–max USD range.
Powered by Gemma native function calling.

### F-06 · Repair History (Stretch)
Past diagnoses saved locally via AsyncStorage.
Thumbnail + issue title + date listed on Home screen.

### F-07 · Share Guide (Stretch)
Export repair steps as text via expo-sharing.
Useful for showing a professional what was diagnosed.

### F-08 · Voice Readout (Stretch)
expo-speech reads steps aloud for hands-free repair mode.

---

## 7. Out of Scope (Post-Hackathon)

- User authentication / accounts
- Cloud backend or database
- Video input analysis
- Multi-language UI (Gemma handles multilingual output natively)
- Push notifications
- Paid professional booking integration

---

## 8. User Flow

Launch App
→ Home Screen
→ Tap "Snap a Photo" OR "Open Gallery"
→ Camera Screen → Capture → Preview → Confirm
→ Diagnosing Screen (loading)
→ Gemma API call → parse JSON
→ IF call_professional
→ Danger Warning Screen (red, reason shown)
→ ELSE
→ Result Screen
→ severity banner + issue + tools + cost
→ Tap "Start Repair"
→ Guide Screen (step cards)
→ Mark steps complete
→ Share guide (stretch)
→ Save to history (stretch)

---

## 9. Screens

| Screen | Route | Description |
|---|---|---|
| Home | `/` | CTA buttons + recent history |
| Camera | `/camera` | Capture or pick image |
| Diagnosing | `/diagnosing` | Loading state while API runs |
| Result | `/result` | Severity + diagnosis + tools + cost |
| Guide | `/guide` | Step-by-step repair cards |
| History | `/history` | Past repairs (stretch) |

---

## 10. Tech Stack Summary

| Layer | Technology |
|---|---|
| Framework | Expo SDK 52 (React Native) |
| Language | TypeScript |
| Package manager | npm |
| Navigation | Expo Router v4 (file-based) |
| Styling | NativeWind v4 + Tailwind CSS |
| State management | Zustand |
| Local storage | AsyncStorage |
| Camera | expo-camera + expo-image-picker |
| AI Model | google/gemma-4-E4B-it |
| AI Access | HuggingFace Inference API |
| Sharing | expo-sharing (stretch) |
| Voice | expo-speech (stretch) |

---

## 11. Gemma 4 Integration Summary

**Model:** `google/gemma-4-E4B-it`
**Access:** HuggingFace Inference API
**Image token budget:** 560 (high detail for appliance diagnosis)
**Thinking mode:** enabled via `<|think|>` in system prompt
**Output:** strict JSON schema — no markdown, no preamble

**Function calls used:**
- `list_tools(issue_type)` → tools needed array
- `estimate_cost(issue_type, region)` → min/max USD
- `check_danger(issue_type)` → severity + professional reason

---

## 12. Environment Variables
EXPO_PUBLIC_HF_API_KEY=your_huggingface_token_here

Stored in `.env.local` — never committed to git.
`.env.local` must be in `.gitignore`.

---

## 13. Project Folder Structure
snap-fix/
├── app/                        # Expo Router screens
│   ├── index.tsx               # Home
│   ├── camera.tsx              # Camera + gallery
│   ├── diagnosing.tsx          # Loading
│   ├── result.tsx              # Diagnosis result
│   ├── guide.tsx               # Step guide
│   └── history.tsx             # History (stretch)
├── components/
│   ├── SeverityBanner.tsx      # Green/Yellow/Red banner
│   ├── StepCard.tsx            # Single repair step
│   ├── ToolChip.tsx            # Tool tag chip
│   ├── CostBadge.tsx           # Cost range display
│   └── LoadingOverlay.tsx      # Diagnosing animation
├── services/
│   └── gemmaService.ts         # HF API + prompt logic
├── store/
│   └── repairStore.ts          # Zustand state
├── types/
│   └── repair.ts               # TypeScript interfaces
├── constants/
│   └── prompts.ts              # System prompt templates
├── Project-docs/
│   ├── PRD.md                  # This file
│   ├── Features.md
│   ├── UIUX.md
│   ├── TechStack.md
│   ├── API.md
│   ├── Architecture.md
│   ├── Security.md
│   ├── Deployment.md
│   └── AI_Instructions.md
├── .env.local                  # Never commit
├── .gitignore
├── app.json
├── package.json
└── tsconfig.json

---

## 14. Branch Strategy
main              ← stable, always demo-ready
feature/*         ← new features (one branch per feature)
fix/*             ← bug fixes
docs/*            ← documentation only

PR rule: every branch reviewed by teammate before merge to main.

---