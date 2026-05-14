# Snap & Fix — Local Data (No Backend)

> No cloud database. All data local via AsyncStorage.

## Storage Keys

### repairs (repair history)
Key: `@snapfix/repairs`
```ts
interface StoredRepair {
  id: string                  // uuid
  created_at: string          // ISO timestamp
  image_base64: string        // compressed thumbnail
  issue_title: string
  severity: 'safe_diy' | 'caution' | 'call_professional'
  result: DiagnosisResult     // full JSON from Gemma
  steps_completed: number[]   // step_numbers marked done
}
```

### preferences
Key: `@snapfix/prefs`
```ts
interface UserPrefs {
  region: string              // for cost localisation later
  voice_enabled: boolean
  history_limit: number       // default 20
}
```

## Rules
- Max 20 repairs stored (drop oldest on overflow)
- Images stored as compressed base64 thumbnail (max 200x200px)
- No user PII ever stored
- All data clears on app uninstall