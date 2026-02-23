"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, BrainCircuit, Sparkles, Command } from "lucide-react";
import { LoadingOverlay } from "@/components/LoadingOverlay";
import { DiagnosticResult } from "@/components/DiagnosticResult";
import { machines, mockAiResponse } from "@/lib/mockData";
import { supabase } from "@/lib/supabase";

export default function AIAnalysisPage() {
    const [symptoms, setSymptoms] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showResult, setShowResult] = useState(false);

    const machine = machines[0];

    const handleAnalyze = async () => {
        if (!symptoms) return;
        setIsAnalyzing(true);

        // Simulate thinking time
        await new Promise(resolve => setTimeout(resolve, 2000));

        try {
            // Attempt to save log to Supabase if configured
            if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
                await supabase.from("logs_mantenimiento").insert({
                    activo_id: null, // Would normally use machine.id from DB
                    description: symptoms,
                    diagnosis_ia: mockAiResponse,
                    type: 'Diagnóstico IA'
                });
            }
        } catch (err) {
            console.log("Could not save log to cloud, remaining in local mode.");
        }

        setIsAnalyzing(false);
        setShowResult(true);
    };

    return (
        <main className="p-8 min-h-screen pb-32 space-y-10">
            <LoadingOverlay isVisible={isAnalyzing} />

            <header className="flex items-center justify-between">
                <Link href="/" className="w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-white/60 hover:text-primary transition-colors">
                    <ChevronLeft size={24} />
                </Link>
                <div className="text-right">
                    <p className="industrial-label">Módulo AI v2</p>
                    <div className="flex items-center gap-2 justify-end">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        <h1 className="font-display text-xl font-black text-white uppercase italic">Diagnóstico</h1>
                    </div>
                </div>
            </header>

            {!showResult ? (
                <div className="space-y-10 animate-in fade-in duration-700">
                    <div className="p-6 rounded-[2.5rem] bg-white/[0.02] border border-white/[0.05] space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <BrainCircuit size={18} />
                            </div>
                            <p className="font-display text-lg font-bold text-white uppercase tracking-tight">{machine.name}</p>
                        </div>
                        <p className="text-white/40 text-sm font-medium leading-relaxed">
                            Describe los síntomas de operación. El sistema procesará datos históricos y manuales para sugerir una causa raíz.
                        </p>
                    </div>

                    <div className="relative group">
                        <textarea
                            value={symptoms}
                            onChange={(e) => setSymptoms(e.target.value)}
                            placeholder="Ej: Detecto vibración inusual en el tren de fuerza y pérdida de potencia al excavar..."
                            className="w-full h-72 bg-white/[0.03] backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 font-sans text-lg text-white placeholder:text-white/10 outline-none transition-all focus:border-primary/30 focus:bg-white/[0.05] resize-none"
                        />
                        <div className="absolute top-8 right-8 text-white/10 group-focus-within:text-primary transition-colors">
                            <Command size={20} />
                        </div>
                    </div>

                    <button
                        onClick={handleAnalyze}
                        disabled={!symptoms}
                        className="premium-btn btn-primary w-full shadow-[0_20px_40px_rgba(245,158,11,0.15)] disabled:opacity-20 disabled:grayscale transition-all"
                    >
                        <Sparkles size={18} />
                        Analizar con IA
                    </button>
                </div>
            ) : (
                <DiagnosticResult />
            )}
        </main>
    );
}
