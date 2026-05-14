# Snap & Fix — API Specification

## HuggingFace Inference API

### Endpoint
POST https://api-inference.huggingface.co/models/google/gemma-4-E4B-it

### Headers
Authorization: Bearer EXPO_PUBLIC_HF_API_KEY
Content-Type: application/json

### Request Body
```json
{
  "model": "google/gemma-4-E4B-it",
  "messages": [
    {
      "role": "system",
      "content": "<system_prompt>"
    },
    {
      "role": "user", 
      "content": [
        {
          "type": "image_url",
          "image_url": {
            "url": "data:image/jpeg;base64,<base64_string>"
          }
        },
        {
          "type": "text",
          "text": "Analyze this and respond in JSON only."
        }
      ]
    }
  ],
  "max_tokens": 1024,
  "temperature": 0.2
}
```

### System Prompt (from /constants/prompts.ts)
You are an expert home repair assistant. Analyze the image.
Respond ONLY in valid JSON. No markdown. No explanation. No preamble.
{
"issue_title": string,
"issue_description": string,
"severity": "safe_diy" | "caution" | "call_professional",
"professional_reason": string | null,
"steps": [
{
"step_number": number,
"instruction": string,
"warning": string | null
}
],
"tools_needed": string[],
"estimated_cost_usd": { "min": number, "max": number }
}

### Success Response
```json
{
  "choices": [{
    "message": {
      "content": "{ ...json string... }"
    }
  }]
}
```

### Error Handling
| Scenario | Action |
|---|---|
| JSON parse fail | Retry once |
| API 429 | Show "Too many requests, wait 30s" |
| API 503 | Show "Model loading, retry in 20s" |
| Network error | Show offline error state |
| severity = call_professional | Block steps UI, show danger screen |

### gemmaService.ts Interface
```ts
export interface DiagnosisResult {
  issue_title: string
  issue_description: string
  severity: 'safe_diy' | 'caution' | 'call_professional'
  professional_reason: string | null
  steps: RepairStep[]
  tools_needed: string[]
  estimated_cost_usd: { min: number; max: number }
}

export interface RepairStep {
  step_number: number
  instruction: string
  warning: string | null
}

export async function diagnose(base64Image: string): Promise<DiagnosisResult>
```