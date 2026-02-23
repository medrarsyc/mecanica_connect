import { cn } from "@/lib/utils";

type BadgeStatus = "CRÍTICO" | "PENDIENTE" | "OK";

interface BadgeProps {
    status: BadgeStatus;
    className?: string;
}

export function Badge({ status, className }: BadgeProps) {
    const styles = {
        "CRÍTICO": "bg-status-critical/10 text-status-critical border-status-critical/20",
        "PENDIENTE": "bg-status-warning/10 text-status-warning border-status-warning/20",
        "OK": "bg-status-success/10 text-status-success border-status-success/20",
    };

    return (
        <div className={cn(
            "px-3 py-1 rounded-full border text-[10px] font-bold tracking-widest uppercase flex items-center gap-2 backdrop-blur-md",
            styles[status],
            className
        )}>
            <span className={cn(
                "w-1.5 h-1.5 rounded-full",
                status === "CRÍTICO" ? "bg-status-critical animate-pulse" :
                    status === "PENDIENTE" ? "bg-status-warning" : "bg-status-success"
            )} />
            {status}
        </div>
    );
}
