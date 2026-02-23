"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Grid, Scan, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export function NavBar() {
    const pathname = usePathname();

    const navItems = [
        { label: "Dashboard", icon: Grid, href: "/" },
        { label: "Scanner", icon: Scan, href: "/scanner" },
        { label: "History", icon: Clock, href: "/historial" },
    ];

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-[342px] z-50">
            <nav className="glass-card rounded-[2.5rem] px-6 py-4 flex justify-between items-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center gap-1 transition-all duration-300 relative px-4 py-2 rounded-2xl",
                                isActive ? "text-primary bg-primary/10" : "text-white/40 hover:text-white"
                            )}
                        >
                            <Icon size={22} className={cn(isActive && "animate-pulse-slow")} />
                            <span className="text-[10px] font-bold uppercase tracking-widest leading-none">
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
