import type { Metadata } from "next";
import type { PropsWithChildren } from "react";
import { Providers } from "@/frontend/providers/providers";
import "./globals.css";

export const metadata: Metadata = {
    title: "Mi aplicación",
    description: "Aplicación interna creada desde spsa-base-repo",
};

export default function RootLayout({ children }: PropsWithChildren) {
    return (
        <html lang="es" suppressHydrationWarning>
            <body className="min-h-svh antialiased">
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
