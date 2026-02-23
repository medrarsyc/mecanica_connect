"use client";

import { BrainCircuit } from "lucide-react";

export function LoadingOverlay({ isVisible }: { isVisible: boolean }) {
    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-2xl flex flex-col items-center justify-center animate-in fade-in duration-500">
            <div className="relative">
                <div className="w-24 h-24 border-2 border-primary/20 rounded-full animate-[spin_3s_linear_infinite]" />
                <div className="absolute inset-0 w-24 h-24 border-t-2 border-primary rounded-full animate-[spin_1s_cubic-bezier(0.16,1,0.3,1)_infinite]" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <BrainCircuit size={32} className="text-primary animate-pulse" />
                </div>
            </div>
            <div className="mt-12 space-y-4 text-center">
                <p className="font-display text-2xl font-black text-white uppercase tracking-tighter italic">
                    AI <span className="text-primary">Processing</span>
                </p>
                <div className="flex gap-1 items-center justify-center">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"
                            style={{ animationDelay: `${i * 0.1}s` }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
