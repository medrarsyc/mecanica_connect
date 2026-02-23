"use client";

import Link from "next/link";
import { ChevronLeft, Zap, Keyboard } from "lucide-react";

export default function QRScannerPage() {
    return (
        <main className="p-8 min-h-screen pb-32 space-y-12">
            <header className="flex items-center justify-between">
                <Link href="/" className="w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-white/60 hover:text-primary transition-colors">
                    <ChevronLeft size={24} />
                </Link>
                <div className="text-right">
                    <p className="industrial-label">Scan Module</p>
                    <div className="flex items-center gap-2 justify-end">
                        <h1 className="font-display text-xl font-black text-white uppercase italic">Active Camera</h1>
                    </div>
                </div>
            </header>

            <div className="flex-1 flex flex-col items-center">
                <div className="relative w-full aspect-square max-w-[320px] rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(245,158,11,0.1)]">
                    {/* Simulated High-Res Camera View */}
                    <div className="absolute inset-0 bg-[#080808]">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                        {/* Dynamic AR elements */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-48 h-48 border border-white/5 rounded-[2rem] animate-pulse-slow" />
                        </div>
                    </div>

                    {/* Minimalist Brackets */}
                    <div className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-xl shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
                    <div className="absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-primary rounded-tr-xl shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
                    <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-primary rounded-bl-xl shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
                    <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-xl shadow-[0_0_15px_rgba(245,158,11,0.5)]" />

                    {/* Smooth Scanning HUD */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent h-1/2 animate-[scanMove_4s_ease-in-out_infinite]" />
                </div>

                <div className="mt-12 text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        <span className="font-mono text-[10px] font-bold text-white tracking-[0.2em] uppercase">Ready to Identify</span>
                    </div>
                    <p className="text-white/40 text-sm font-medium leading-relaxed max-w-[240px] mx-auto">
                        Ubica el código QR en la placa identificativa de la máquina para cargar el gemelo digital.
                    </p>
                </div>

                <div className="w-full mt-auto pt-12 space-y-4">
                    <button className="premium-btn btn-outline w-full gap-4">
                        <Keyboard size={18} />
                        Entrada Manual
                    </button>
                </div>
            </div>

            <style jsx global>{`
        @keyframes scanMove {
          0%, 100% { transform: translateY(-50%); opacity: 0; }
          50% { transform: translateY(150%); opacity: 1; }
        }
      `}</style>
        </main>
    );
}
