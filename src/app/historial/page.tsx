import { NavBar } from "@/components/NavBar";
import { ChevronLeft, Search, Command, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/Badge";

export default function HistoryPage() {
    const history = [
        { id: "WO-9921", machine: "EXCAVADORA CAT 320 GC", type: "MANTENIMIENTO PREVENTIVO", date: "15 FEB 2026", status: "OK" as const },
        { id: "WO-9918", machine: "CARGADOR KOMATSU WA380", type: "CAMBIO DE FILTROS", date: "10 FEB 2026", status: "OK" as const },
        { id: "WO-9899", machine: "MOTONIVELADORA JD 672G", type: "REPARACIÓN HIDRÁULICA", date: "02 FEB 2026", status: "OK" as const },
    ];

    return (
        <main className="p-8 min-h-screen pb-32 space-y-10">
            <header className="flex items-center justify-between">
                <Link href="/" className="w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-white/60 hover:text-primary transition-colors">
                    <ChevronLeft size={24} />
                </Link>
                <div className="text-right">
                    <p className="industrial-label">Service Registry</p>
                    <div className="flex items-center gap-2 justify-end">
                        <h1 className="font-display text-xl font-black text-white uppercase italic">Logs</h1>
                    </div>
                </div>
            </header>

            <div className="relative group">
                <input
                    type="text"
                    placeholder="BUSCAR ORDEN O SERIAL..."
                    className="w-full h-16 bg-white/[0.03] border border-white/5 rounded-2xl pl-14 pr-6 font-sans font-bold text-sm text-white placeholder:text-white/10 outline-none focus:border-primary/20 transition-all"
                />
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/10 group-focus-within:text-primary transition-colors">
                    <Search size={18} />
                </div>
            </div>

            <section className="space-y-4 stagger-in">
                {history.map((item) => (
                    <div key={item.id} className="glass-card p-5 rounded-[2rem] flex flex-col gap-4 group hover:bg-white/[0.05] transition-all duration-300">
                        <div className="flex justify-between items-start">
                            <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                                <Command size={16} />
                            </div>
                            <Badge status={item.status} className="scale-90" />
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between items-center">
                                <p className="font-mono text-[10px] text-primary font-bold tracking-widest uppercase">{item.id}</p>
                                <p className="font-mono text-[9px] text-white/20 font-bold uppercase tracking-widest">{item.date}</p>
                            </div>
                            <h3 className="font-display text-lg font-black text-white uppercase tracking-tight">{item.machine}</h3>
                            <div className="flex items-center gap-2 text-[10px] font-bold text-white/30 uppercase tracking-widest italic">
                                <TrendingUp size={10} className="text-primary" />
                                {item.type}
                            </div>
                        </div>

                        <div className="h-px bg-white/5" />

                        <button className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] hover:text-primary transition-colors text-right">
                            View Technical Report →
                        </button>
                    </div>
                ))}
            </section>
        </main>
    );
}
