import type { Metadata } from "next";
import "./globals.css";
import { NavBar } from "@/components/NavBar";

export const metadata: Metadata = {
    title: "MECÁNICA CONNECT - Premium Maintenance",
    description: "Next-generation AI maintenance for heavy machinery",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es" className="dark scroll-smooth">
            <body className="antialiased selection:bg-primary/20 selection:text-primary">
                <div className="mx-auto max-w-[390px] min-h-screen bg-background relative shadow-[0_0_100px_rgba(0,0,0,1)] border-x border-white/[0.03]">
                    <div className="min-h-screen">
                        {children}
                    </div>
                    <NavBar />
                </div>
            </body>
        </html>
    );
}
