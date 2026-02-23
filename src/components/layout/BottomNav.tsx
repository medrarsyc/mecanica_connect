"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ScanLine, History } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
    const pathname = usePathname();

    const navItems = [
        { label: "Dashboard", icon: LayoutDashboard, href: "/" },
        { label: "QR", icon: ScanLine, href: "/escanear" },
        { label: "Historial", icon: History, href: "/historial" },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-muted px-6 py-2 flex justify-between items-center z-50 h-20">
            {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex flex-col items-center justify-center space-y-1 transition-colors min-w-[64px] h-full",
                            isActive ? "text-primary" : "text-muted-foreground"
                        )}
                    >
                        <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
