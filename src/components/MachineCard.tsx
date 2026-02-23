import { Badge } from "./Badge";
import { Machine } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowUpRight, Activity } from "lucide-react";

export function MachineCard({ machine }: { machine: Machine }) {
    const isOldRevision = machine.lastRevisionDays > 30;

    return (
        <div className="glass-card p-6 rounded-[2rem] flex flex-col gap-6 group hover:bg-white/[0.05] transition-all duration-500">
            <div className="flex justify-between items-start">
                <div className="space-y-1">
                    <Badge status={machine.status} />
                    <h3 className="font-display text-2xl font-black text-white tracking-tight uppercase group-hover:text-primary transition-colors">
                        {machine.name}
                    </h3>
                </div>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-white/40 group-hover:text-primary transition-colors">
                    <Activity size={20} />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                    <p className="industrial-label">Serial Ident</p>
                    <p className="font-mono text-sm text-white/90">{machine.serial}</p>
                </div>
                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                    <p className="industrial-label">Operation Time</p>
                    <p className="font-mono text-sm text-white/90">{machine.hours.toLocaleString()} hrs</p>
                </div>
            </div>

            <div className="flex items-center justify-between px-1">
                <div className="space-y-0.5">
                    <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Estado de Servicio</p>
                    <p className={cn(
                        "text-xs font-bold uppercase tracking-tight",
                        isOldRevision ? "text-status-critical" : "text-white/60"
                    )}>
                        Revisión hace {machine.lastRevisionDays} días
                    </p>
                </div>
                <Link href="/diagnostico" className="relative">
                    <button className="w-14 h-14 rounded-2xl bg-primary text-black flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.3)] group-hover:rotate-12">
                        <ArrowUpRight size={24} />
                    </button>
                </Link>
            </div>
        </div>
    );
}
