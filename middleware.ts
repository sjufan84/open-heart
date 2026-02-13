import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Routes that require authentication
const isProtectedRoute = createRouteMatcher([
    "/studio(.*)",
    "/api/studio(.*)",
]);

// Routes that are public
const isPublicRoute = createRouteMatcher([
    "/",
    "/blog(.*)",
    "/videos(.*)",
    "/events(.*)",
    "/sign-in(.*)",
    "/sign-up(.*)",
    "/api/webhooks(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
    // Protect studio routes - require admin or editor role
    if (req.nextUrl.pathname.startsWith("/studio")) {
        const { sessionClaims } = await auth();
        const role = (sessionClaims?.publicMetadata as any)?.role as string | undefined;

        // If no role or not admin/editor, redirect to home
        if (!role || !["admin", "editor"].includes(role)) {
            const url = new URL("/", req.url);
            return Response.redirect(url);
        }
    }

    // Require authentication for protected routes
    if (isProtectedRoute(req)) {
        await auth.protect();
    }
});

export const config = {
    matcher: [
        // Skip Next.js internals and all static files, unless found in search params
        "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webp)).*)",
        // Always run for API routes
        "/(api|trpc)(.*)",
    ],
};
