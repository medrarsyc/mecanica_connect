#!/bin/bash
# skills.sh — Mecánica Connect MVP
# Capacidades habilitadas para el agente Antigravity

# LEER contexto del proyecto
export SKILL_READ_DOCS=enabled        # Lee /docs/*.md antes de generar código
export SKILL_FILESYSTEM=enabled       # Crea y edita archivos en /src
export SKILL_CODE_INTERPRETER=enabled # Ejecuta lógica simulada (mock data, timers)

# CONSTRUIR UI
export SKILL_TAILWIND=enabled         # Diseño con clases Tailwind únicamente
export SKILL_TYPESCRIPT=enabled       # Todo el código en TypeScript
export SKILL_LUCIDE_ICONS=enabled     # Íconos de Lucide-React

# RESTRICCIONES (para ahorrar tokens)
export SKILL_REAL_API_CALLS=disabled  # NO llamar APIs reales — usar mock data
export SKILL_SUPABASE_LIVE=disabled   # NO conectar Supabase real — simular DB
export SKILL_EXTERNAL_LIBS=disabled   # NO instalar librerías externas

# PROTOCOLO DE AGENTE
export AGENT_MODE=builder             # No explicar — construir directamente
export OUTPUT_TARGET=./src            # Todo el código va a /src
export DOCS_PATH=./docs               # Leer contexto desde aquí