# Snap & Fix — Security Requirements

## API Key Protection
- HF API key ONLY in .env.local
- Accessed via EXPO_PUBLIC_HF_API_KEY
- .env.local in .gitignore — never commit
- If key exposed: rotate immediately on HuggingFace dashboard

## Input Validation
- Image must be jpeg/png only — validate MIME before encode
- Max image size: 4MB before base64
- Compress image before sending: max 1024x1024px
- Reject non-image files silently

## Data Privacy
- No user data sent to any server except HF API (image only)
- No analytics, no tracking
- Images never stored in full res — thumbnail only in AsyncStorage
- No PII collected anywhere

## AI Safety
- System prompt always instructs severity classification
- call_professional blocks ALL step rendering in UI
- App never overrides Gemma's danger assessment
- Retry logic capped at 1 retry — no infinite loops

## Dependencies
- Run `npm audit` before submission
- No packages with high/critical CVEs
- Keep expo SDK and all packages at latest stable

## .gitignore must include
```
.env.local
.env
node_modules/
.expo/
```
