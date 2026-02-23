# technical_specs.md

## Stack
- Framework: Next.js 14 (App Router)
- Styles: Tailwind CSS only
- Icons: Lucide-React
- Language: TypeScript
- DB (simulated): static JSON data (no real Supabase calls in MVP)
- Deploy: Vercel

## UI Rules (strict)
- Dark mode ONLY. Background: #0f0f0f
- Accent: #F59E0B (Caterpillar Yellow)
- Text primary: #F9FAFB
- Text muted: #6B7280
- Buttons: min 44px height, rounded-xl
- Mobile-first, max-width 390px centered

## Component Pattern
- Atomic: Button, Badge, Card, NavBar
- No external UI libraries (only Tailwind + Lucide)
- Single file per screen

## AI Response (simulated — no real API call)
- Trigger: user clicks "Analizar con IA"
- Show: 1500ms loading spinner
- Then render: hardcoded response object with fields:
  { warning, diagnosis, steps[], reference }

## Data (use this mock — no DB needed)
machines = [
  { id:1, name:"Excavadora Cat 320 GC", status:"CRÍTICO", lastService:"2025-12-10" },
  { id:2, name:"Cargador Komatsu WA380", status:"PENDIENTE", lastService:"2026-01-15" },
  { id:3, name:"Motoniveladora John Deere 672G", status:"OK", lastService:"2026-02-01" }
]
