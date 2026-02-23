import { cn } from "@/lib/utils";

interface BadgeProps {
    children: React.ReactNode;
    variant: "CRÃTICO" | "PENDIENTE" | "OK";
    className?: string;
}

export function Badge({ children, variant, className }: BadgeProps) {
    const variants = {
        "CRÃTICO": "bg-critical/20 text-critical border-critical/50",
        "PENDIENTE": "bg-pending/20 text-pending border-pending/50",
        "OK": "bg-ok/20 text-ok border-ok/50",
    };

    return (
        <span
            className={cn(
                "px-2 py-0.5 text-[10px] font-bold border rounded uppercase tracking-tighter",
                variants[variant],
                className
            )}
        >
            {children}
        </span>
    );
}
