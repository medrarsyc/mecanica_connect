"use client";

import { useEffect, useState } from "react";
import { MachineCard } from "@/components/MachineCard";
import { machines as mockMachines, Machine } from "@/lib/mockData";
import { supabase } from "@/lib/supabase";
import { LayoutGrid, Bell } from "lucide-react";

export default function Dashboard() {
    const [machines, setMachines] = useState<Machine[]>(mockMachines);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const { data, error } = await supabase
                    .from("activos")
                    .select("*")
                    .order("created_at", { ascending: false });

                if (error) throw error;
                if (data && data.length > 0) {
                    // Map DB fields to expected Machine interface if necessary
                    const mappedData: Machine[] = data.map(item => ({
                        id: item.id,
                        name: item.name,
                        serial: item.serial,
                        hours: item.hours,
                        zone: item.zone,
                        status: item.status,
                        lastRevisionDays: item.last_revision_days
                    }));
                    setMachines(mappedData);
                }
            } catch (err) {
                console.log("Supabase not connected, using mock data.", err);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    return (
        <main className="p-8 space-y-10 min-h-screen pb-32">
            <header className="flex justify-between items-center">
                <div className="space-y-1">
                    <p className="industrial-label">Mecánica Connect</p>
                    <h1 className="font-display text-4xl font-black text-white leading-none uppercase tracking-tighter">
                        Fleet <span className="text-primary">Status</span>
                    </h1>
                </div>
                <div className="flex gap-3">
                    <button className="w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-white/60 hover:text-primary transition-colors">
                        <Bell size={20} />
                    </button>
                    <div className="w-12 h-12 rounded-2xl bg-white/10 p-1">
                        <div className="w-full h-full rounded-xl bg-gradient-to-br from-primary to-orange-600" />
                    </div>
                </div>
            </header>

            <div className="flex items-center gap-4 bg-white/[0.03] p-2 rounded-2xl border border-white/[0.05]">
                <div className="flex-1 bg-primary text-black flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all">
                    <LayoutGrid size={14} />
                    All Machines
                </div>
                <div className="flex-1 text-white/40 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-colors cursor-pointer">
                    Critical Focus
                </div>
            </div>

            <section className="grid gap-6 stagger-in">
                {loading ? (
                    <div className="h-48 rounded-[2rem] glass-card animate-pulse flex items-center justify-center">
                        <p className="industrial-label">Actualizando Flota...</p>
                    </div>
                ) : (
                    machines.map((m) => (
                        <MachineCard key={m.id} machine={m} />
                    ))
                )}
            </section>
        </main>
    );
}
