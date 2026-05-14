# Snap & Fix — Tech Stack

## Mobile App
| Layer | Choice | Version |
|---|---|---|
| Framework | Expo (React Native) | SDK 52 |
| Language | TypeScript | 5.x |
| Package manager | npm | 10.x |
| Navigation | Expo Router | v4 |
| Styling | NativeWind + Tailwind | v4 + 3.4 |
| State | Zustand | latest |
| Storage | AsyncStorage | latest |
| Icons | @expo/vector-icons (Ionicons) | latest |

## AI
| Layer | Choice |
|---|---|
| Model | google/gemma-4-E4B-it |
| Access | HuggingFace Inference API |
| Output | Strict JSON schema |
| Image token budget | 560 |
| Function calling | list_tools, estimate_cost, check_danger |

## Device APIs
| Feature | Package |
|---|---|
| Camera | expo-camera |
| Gallery | expo-image-picker |
| Share | expo-sharing (stretch) |
| Voice | expo-speech (stretch) |
| Animations | react-native-reanimated |

## Environment
EXPO_PUBLIC_HF_API_KEY=hf_xxxxx
Never commit. Always .gitignore .env.local

## Installation
```bash
npx create-expo-app@latest snap-fix --template blank-typescript
cd snap-fix
npx expo install expo-router expo-camera expo-image-picker
npx expo install @react-native-async-storage/async-storage
npx expo install react-native-reanimated
npm install zustand nativewind@^4.0.1
npm install --save-dev tailwindcss@3.4.0
npm install @expo/vector-icons
```
