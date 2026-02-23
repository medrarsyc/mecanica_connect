import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { HardHat, Calendar } from "lucide-react";
import Link from "next/link";

interface MachineCardProps {
    name: string;
    model: string;
    status: "CRÃTICO" | "PENDIENTE" | "OK";
    lastService: string;
}

export function MachineCard({ name, model, status, lastService }: MachineCardProps) {
    return (
        <div className="industrial-card p-4 space-y-4 relative overflow-hidden">
            {/* Decorative metal texture pattern simplified */}
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <HardHat size={64} />
            </div>

            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-xl font-black uppercase tracking-tight text-foreground">{name}</h3>
                    <p className="text-xs font-bold text-muted-foreground uppercase">{model}</p>
                </div>
                <Badge variant={status}>{status}</Badge>
            </div>

            <div className="flex items-center space-x-2 text-xs text-muted-foreground font-mono">
                <Calendar size={14} />
                <span>Ãšltimo servicio: {lastService}</span>
            </div>

            <Link href="/diagnostico" className="block w-full">
                <Button size="lg" className="w-full">
                    DiagnÃ³stico IA
                </Button>
            </Link>
        </div>
    );
}
