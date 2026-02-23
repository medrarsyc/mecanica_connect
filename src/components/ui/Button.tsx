import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
    size?: "sm" | "md" | "lg" | "xl";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        const variants = {
            primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_4px_0_0_#92400E] active:translate-y-1 active:shadow-none transition-all",
            secondary: "bg-muted text-foreground hover:bg-muted/80",
            outline: "border-2 border-primary text-primary hover:bg-primary/10",
            ghost: "text-foreground hover:bg-muted font-normal",
            danger: "bg-critical text-critical-foreground hover:bg-critical/90 shadow-[0_4px_0_0_#991B1B] active:translate-y-1 active:shadow-none transition-all",
        };

        const sizes = {
            sm: "h-9 px-3 text-xs",
            md: "h-11 px-6 text-sm",
            lg: "h-14 px-8 text-base font-bold uppercase tracking-wide",
            xl: "h-16 px-10 text-lg font-black uppercase tracking-widest",
        };

        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-xl font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50 disabled:pointer-events-none min-h-[44px]",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";
