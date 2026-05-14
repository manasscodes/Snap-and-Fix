# Snap & Fix — UI/UX Design System

> This is the master design reference for all screens.
> AI coding agents must follow this document exactly when building components and screens.

---

## 1. Design Philosophy

**Style:** Premium mobile — clean, confident, modern utility
**Tone:** Trustworthy and calm. This app deals with safety — design must feel reliable, not playful.
**Reference:** Fintech/wealth management aesthetic adapted for repair utility
**Core principle:** Information hierarchy over decoration. Every element earns its place.

---

## 2. Color System

### Base Palette
/* Backgrounds /
--color-bg-primary:       #F5F6FA;   / app background /
--color-bg-card:          #FFFFFF;   / white cards /
--color-bg-elevated:      #FFFFFF;   / modals, sheets */
/* Hero Card — Blue Gradient /
--color-hero-start:       #1A3A6B;   / deep navy /
--color-hero-end:         #2E6BE6;   / bright blue */
--color-hero-text:        #FFFFFF;
--color-hero-subtext:     rgba(255,255,255,0.72);
/* Typography /
--color-text-primary:     #0D1117;   / near black /
--color-text-secondary:   #6B7280;   / muted gray /
--color-text-tertiary:    #9CA3AF;   / placeholder */
/* Severity Colors (critical — must not change) /
--color-safe:             #22C55E;   / green — safe DIY /
--color-safe-bg:          #F0FDF4;
--color-caution:          #F59E0B;   / amber — caution /
--color-caution-bg:       #FFFBEB;
--color-danger:           #EF4444;   / red — call pro */
--color-danger-bg:        #FEF2F2;
/* Sparkline / trend */
--color-trend-up:         #22C55E;
--color-trend-down:       #EF4444;
/* UI Chrome */
--color-border:           #E5E7EB;
--color-border-light:     rgba(0,0,0,0.06);
--color-shadow:           rgba(0,0,0,0.08);
--color-overlay:          rgba(0,0,0,0.48);

### NativeWind Custom Colors (tailwind.config.js)
```js
colors: {
  bg: '#F5F6FA',
  card: '#FFFFFF',
  'hero-start': '#1A3A6B',
  'hero-end': '#2E6BE6',
  primary: '#0D1117',
  secondary: '#6B7280',
  safe: '#22C55E',
  'safe-bg': '#F0FDF4',
  caution: '#F59E0B',
  'caution-bg': '#FFFBEB',
  danger: '#EF4444',
  'danger-bg': '#FEF2F2',
  border: '#E5E7EB',
}
```

---

## 3. Typography

### Font Family
**Primary:** `SF Pro Display` (iOS) / `Roboto` (Android) via system font
**Numbers/Hero:** Use fontWeight 700–800 for large numeric display
**Do NOT use:** Inter, Arial, generic sans-serif

```js
// In styles or NativeWind
fontFamily: {
  display: ['SF Pro Display', 'Roboto', 'sans-serif'],
  body:    ['SF Pro Text',    'Roboto', 'sans-serif'],
}
```

### Type Scale

| Token | Size | Weight | Usage |
|---|---|---|---|
| `text-hero` | 36px | 800 | Hero numbers (balance display) |
| `text-title` | 22px | 700 | Screen titles |
| `text-heading` | 18px | 600 | Card headings, item names |
| `text-body` | 15px | 400 | Body text, descriptions |
| `text-label` | 13px | 400 | Labels, subtitles |
| `text-caption` | 11px | 400 | Timestamps, metadata |

### Usage Rules
- Hero numbers: always `fontWeight: '800'`, color `--color-hero-text` on blue or `--color-text-primary` on white
- Section labels (e.g. "Favourites"): `text-label`, `color-text-secondary`, `fontWeight: '600'`, UPPERCASE tracking
- Never use fontWeight below 400 in the app

---

## 4. Spacing System

Base unit: **4px**

| Token | Value | Usage |
|---|---|---|
| `space-1` | 4px | Micro gaps |
| `space-2` | 8px | Icon padding, chip gap |
| `space-3` | 12px | Inner card padding |
| `space-4` | 16px | Standard element gap |
| `space-5` | 20px | Screen horizontal padding |
| `space-6` | 24px | Section gap |
| `space-8` | 32px | Large section separator |

**Screen horizontal padding:** always `20px` left + right
**Card inner padding:** `20px` all sides

---

## 5. Border Radius

| Token | Value | Usage |
|---|---|---|
| `rounded-sm` | 8px | Chips, small tags |
| `rounded-md` | 12px | Action buttons, list items |
| `rounded-lg` | 16px | Cards |
| `rounded-xl` | 20px | Hero card |
| `rounded-full` | 9999px | Quick action circles, avatars |

---

## 6. Shadow / Elevation

```js
// Card shadow
shadow: {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,          // Android
  },
  hero: {
    shadowColor: '#1A3A6B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.24,
    shadowRadius: 20,
    elevation: 8,
  },
  nav: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 12,
  }
}
```

---

## 7. Component Specs

### Hero Card (Blue Gradient)
background:     linear gradient #1A3A6B → #2E6BE6 (135deg)
borderRadius:   20px
padding:        20px
width:          100% (minus 40px screen margin)
height:         ~160px
text:           white
shadow:         hero shadow (see above)
Used on: Home screen to show current repair context or app tagline.

---

### Quick Action Buttons
container:      column, centered
icon wrapper:   48x48px circle, bg #FFFFFF, shadow card
icon:           20px, color #0D1117
label:          text-caption, color-text-secondary, marginTop 6px
gap between:    equal distribution in row
4 buttons per row max: Snap, Gallery, History, More

---

### List Item Row (Repair History)
height:         72px
padding:        0 20px
layout:         row, space-between, center aligned
left:           64x64 rounded-md thumbnail image
middle:         title (text-heading) + subtitle (text-label, secondary)
right:          value text (text-heading, bold) + trend line or badge
divider:        1px, color-border-light, inset 84px left

---

### Severity Banner
safe_diy:
bg: #F0FDF4   border-left: 4px solid #22C55E
icon: checkmark circle, color #22C55E
text: "Safe to Repair Yourself"
caution:
bg: #FFFBEB   border-left: 4px solid #F59E0B
icon: warning triangle, color #F59E0B
text: "Proceed with Caution"
call_professional:
bg: #FEF2F2   border-left: 4px solid #EF4444
icon: shield-x, color #EF4444
text: "Do Not Attempt — Call a Professional"

---

### Step Card
bg:             #FFFFFF
borderRadius:   12px
padding:        16px
shadow:         card shadow
left accent:    4px wide vertical bar, color based on severity
step number:    24x24px circle, bg hero-end, text white, fontWeight 700
instruction:    text-body, color primary
warning:        text-caption, color caution or danger, italic, marginTop 8px
margin-bottom:  12px

---

### Tool Chip
bg:             #F5F6FA
borderRadius:   8px
padding:        6px 12px
text:           text-label, fontWeight 500, color primary
border:         1px solid color-border

---

### Cost Badge
layout:         row, two values (min – max)
text:           text-heading, fontWeight 700
currency:       text-label, secondary
bg:             hero gradient card (mini version)
borderRadius:   12px
padding:        12px 16px

---

### Bottom Navigation Bar
bg:             #FFFFFF
borderRadius:   0 (full width) with top rounded corners 20px
shadow:         nav shadow
height:         80px (includes safe area)
padding-bottom: safe area inset
tabs:           3 — Home (house), Diagnose (camera), History (clock)
active:         icon color hero-end, label fontWeight 600
inactive:       icon + label color-text-tertiary
active indicator: none (rely on color only)

---

### Primary Button (CTA)
bg:             linear gradient #1A3A6B → #2E6BE6
borderRadius:   14px
height:         54px
text:           text-body, fontWeight 600, white
shadow:         hero shadow (reduced)
full width:     yes (minus 40px margin)

---

### Secondary Button
bg:             #FFFFFF
border:         1.5px solid color-border
borderRadius:   14px
height:         54px
text:           text-body, fontWeight 500, color-text-primary

---

### Loading State (Diagnosing Screen)
bg:             hero gradient (full screen)
animation:      pulsing Snap & Fix logo + spinner ring
text:           "Gemma is analyzing your image…", white, text-body
subtext:        rotating tips ("Checking for electrical hazards…"), white 72% opacity

---

## 8. Screen-by-Screen Layout

### Home Screen (`/`)
StatusBar:          light content
Header:             avatar left + name + "Premium" badge | icons right (gift, bell)
Hero Card:          full-width gradient — tagline + last repair summary
Quick Actions row:  Snap · Gallery · History · More
Section label:      "Recent Repairs" + search + filter icons
List:               repair history rows (or empty state if none)
Bottom Nav:         fixed

### Camera Screen (`/camera`)
Full screen camera preview
Top bar:            X close (white, top-left) + flash toggle (top-right)
Bottom overlay:     dark gradient
Capture button:     72px white circle, centered
Gallery shortcut:   bottom-left, 48px rounded-md thumbnail
Confirm button:     appears after capture — "Use Photo" primary btn

### Diagnosing Screen (`/diagnosing`)
Full screen hero gradient bg
Center:             app icon → pulsing ring animation
Image thumbnail:    80x80 rounded-xl, top of screen
Status text:        rotating analysis messages
Progress:           thin animated line at top (indeterminate)

### Result Screen (`/result`)
Header:             back arrow + "Diagnosis"
Image thumbnail:    full width, height 200px, rounded-xl, top
Severity Banner:    below image
Issue Title:        text-title, bold, marginTop 16px
Description:        text-body, secondary, marginTop 8px
Tools row:          horizontal scroll chip list
Cost card:          mini gradient card
CTA:                "Start Repair Guide" primary button, sticky bottom

### Guide Screen (`/guide`)
Header:             back + "Repair Guide" + step count badge
Progress bar:       thin, hero-end color, fills as steps completed
Step cards:         scrollable list
Each card:          step number circle + instruction + warning
Mark complete:      tap card → checkmark, card dims slightly
Bottom:             "All Done!" celebration state when last step marked
Share button:       top-right header icon (stretch)

---

## 9. Iconography

**Library:** `@expo/vector-icons` → use `Ionicons` set
**Style:** Outline by default, filled for active states
**Size:** 22px nav, 20px action buttons, 18px inline

Key icons:
Home:         home-outline / home
Camera:       camera-outline / camera
History:      time-outline / time
Flash:        flash-outline / flash
Close:        close-outline
Check:        checkmark-circle-outline / checkmark-circle
Warning:      warning-outline / warning
Shield:       shield-outline
Tools:        build-outline
Cost:         cash-outline
Share:        share-outline
Arrow back:   arrow-back-outline
Send:         paper-plane-outline

---

## 10. Animation Guidelines

| Interaction | Animation |
|---|---|
| Screen transition | slide from right (default Expo Router) |
| Card appear | fade + translateY(8px → 0), duration 250ms |
| Severity banner | slide in from top, duration 300ms |
| Step complete | scale 0.97 → 1.02 → 1, checkmark fade in |
| Loading pulse | opacity 1 → 0.4 → 1, 1.2s infinite |
| Button press | scale 0.97, duration 100ms |
| Hero card | subtle shimmer on mount (once) |

Use `react-native` `Animated` API or `react-native-reanimated`.

---

## 11. Empty States

### No repair history
Illustration:   wrench icon, 80px, color-text-tertiary
Title:          "No repairs yet"
Subtitle:       "Snap a photo of something broken to get started"
CTA:            "Snap a Photo" primary button

### API error
Icon:           cloud-offline, color caution
Title:          "Could not analyze image"
Subtitle:       "Check your connection and try again"
CTA:            "Retry" + "Try different photo"

---

## 12. Responsive Rules

- Design target: 390px width (iPhone 15 base)
- All widths: use `%` or `flex` — never hardcode px widths for containers
- Safe area: always use `SafeAreaView` or `useSafeAreaInsets`
- Bottom nav: account for home indicator (34px on modern iPhones)
- Text: never hardcode — use scale from type system only

---

## 13. Do / Do Not

| Do | Do Not |
|---|---|
| Use gradient for hero + CTA only | Apply gradient to every card |
| Use severity colors only for severity | Use red/green for decoration |
| Keep screen padding 20px | Let content touch screen edges |
| Use card shadow on elevated surfaces | Stack multiple shadow layers |
| Maintain 4.5:1 contrast ratio | Use light gray text on white |
| Animate purposefully | Add animation to every element |
| Use Ionicons consistently | Mix icon libraries |