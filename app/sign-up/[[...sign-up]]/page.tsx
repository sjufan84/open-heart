import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="font-display text-3xl font-semibold text-foreground mb-2">
                        Join Our Community
                    </h1>
                    <p className="text-muted-foreground">
                        Create an account to get started
                    </p>
                </div>
                <SignUp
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