import "@testing-library/jest-dom";
import { vi } from "vitest";

// Mock Next.js navigation
vi.mock("next/navigation", () => ({
    useRouter: () => ({
        push: vi.fn(),
        replace: vi.fn(),
        back: vi.fn(),
        forward: vi.fn(),
        refresh: vi.fn(),
        prefetch: vi.fn(),
    }),
    usePathname: () => "/",
    useSearchParams: () => new URLSearchParams(),
}));

// Mock next-themes
vi.mock("next-themes", () => ({
    useTheme: () => ({
        theme: "light",
        setTheme: vi.fn(),
        themes: ["light", "dark"],
    }),
    ThemeProvider: ({ children }: { children: React.ReactNode }) => children,
}));

// Mock Clerk
vi.mock("@clerk/nextjs", () => ({
    useUser: () => ({
        isSignedIn: false,
        user: null,
    }),
    useAuth: () => ({
        isSignedIn: false,
        userId: null,
    }),
    SignInButton: ({ children }: { children: React.ReactNode }) => children,
    SignUpButton: ({ children }: { children: React.ReactNode }) => children,
    UserButton: () => null,
    ClerkProvider: ({ children }: { children: React.ReactNode }) => children,
}));

vi.mock("@clerk/nextjs/server", () => ({
    auth: () => ({
        userId: null,
        sessionClaims: null,
    }),
    currentUser: () => null,
}));
