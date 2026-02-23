import { AlertCircle, Target, CheckCircle2, BookOpen } from "lucide-react";
import { mockAiResponse } from "@/lib/mockData";

export function DiagnosticResult() {
    const { warning, diagnosis, steps, reference } = mockAiResponse;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="p-6 rounded-[2rem] bg-status-critical/5 border border-status-critical/20 flex items-start gap-4">
                <div className="p-3 bg-status-critical/10 rounded-2xl text-status-critical">
                    <AlertCircle size={24} />
                </div>
                <div className="space-y-1">
                    <p className="industrial-label text-status-critical/60">Precaución Crítica</p>
                    <p className="text-white font-bold leading-tight uppercase tracking-tight">
                        {warning.replace("PRECAUCIÓN DE SEGURIDAD: ", "")}
                    </p>
                </div>
            </div>

            <div className="glass-card p-8 rounded-[2.5rem] space-y-8">
                <div className="space-y-2">
                    <p className="industrial-label">Diagnóstico IA</p>
                    <div className="flex gap-4 items-start">
                        <div className="p-3 bg-primary/10 rounded-2xl text-primary mt-1">
                            <Target size={24} />
                        </div>
                        <p className="text-2xl font-black text-white leading-tight">
                            {diagnosis}
                        </p>
                    </div>
                </div>

                <div className="h-px bg-white/5" />

                <div className="space-y-6">
                    <p className="industrial-label">Protocolo de Intervención</p>
                    <div className="space-y-6">
                        {steps.map((step, i) => (
                            <div key={step.id} className="flex gap-4 group">
                                <div className="flex flex-col items-center">
                                    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-mono text-xs font-bold text-white/40 group-hover:bg-primary group-hover:text-black group-hover:border-primary transition-all duration-300">
                                        {i + 1}
                                    </div>
                                    {i !== steps.length - 1 && <div className="w-px flex-1 bg-white/5 my-2" />}
                                </div>
                                <div className="pb-4 flex-1">
                                    <p className="text-white font-bold tracking-tight mb-1">{step.text}</p>
                                    <p className="text-[11px] font-mono text-white/30 uppercase tracking-widest">{step.expected}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <BookOpen size={16} className="text-primary" />
                        <p className="font-mono text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">{reference}</p>
                    </div>
                    <button className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">Manual →</button>
                </div>
            </div>

            <div className="space-y-4">
                <button className="premium-btn btn-outline w-full cursor-not-allowed opacity-40">
                    Generar Orden de Trabajo
                </button>
                <p className="text-center text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">
                    Módulo de integración v2.0
                </p>
            </div>
        </div>
    );
}
