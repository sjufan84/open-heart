"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { useTheme } from "next-themes";

export function ClerkAuthProvider({ children }: { children: React.ReactNode }) {
    const { theme } = useTheme();

    return (
        <ClerkProvider
            appearance={{
                baseTheme: theme === "dark" ? dark : undefined,
                variables: {
                    colorPrimary: theme === "dark" ? "#b8860b" : "#8b4513",
                    colorBackground: theme === "dark" ? "#1a1a2e" : "#faf8f5",
                    colorInputBackground: theme === "dark" ? "#16213e" : "#ffffff",
                    colorInputText: theme === "dark" ? "#f5f5f5" : "#2d2d2d",
                },
                elements: {
                    formButtonPrimary: {
                        fontSize: "0.875rem",
                        textTransform: "none",
                        borderRadius: "0.5rem",
                    },
                    card: {
                        borderRadius: "0.75rem",
                    },
                },
            }}
        >
            {children}
        </ClerkProvider>
    );
}
