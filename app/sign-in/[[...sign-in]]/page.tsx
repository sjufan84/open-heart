import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="font-display text-3xl font-semibold text-foreground mb-2">
                        Welcome Back
                    </h1>
                    <p className="text-muted-foreground">
                        Sign in to access the studio
                    </p>
                </div>
                <SignIn
                    appearance={{
                        elements: {
                            card: "bg-card border border-border shadow-lg",
                        },
                    }}
                />
            </div>
        </div>
    );
}