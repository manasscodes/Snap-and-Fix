# Snap & Fix — Deployment (Hackathon)

## Goal: working demo by May 18 2026

## Dev (daily)
```bash
npx expo start
# scan QR with Expo Go app on phone
```

## Demo Build (for video recording)
```bash
# iOS simulator
npx expo run:ios

# Android emulator  
npx expo run:android
```

## Expo Go (fastest for judges)
- Share QR code or exp:// link
- Judge scans → app opens instantly
- No app store needed

## EAS Build (if time — bonus points)
```bash
npm install -g eas-cli
eas build --platform all --profile preview
```

## Submission Checklist
- [ ] GitHub repo public
- [ ] README.md with setup instructions
- [ ] .env.local NOT committed
- [ ] Demo video max 3 min (screen record on phone)
- [ ] Kaggle submission form filled
- [ ] Technical writeup mentions: Gemma 4, multimodal, function calling, offline-first

## README must include
- Problem statement
- Solution + Gemma 4 usage
- Setup steps (npm install + expo start)
- Screenshots or GIF
- Team names