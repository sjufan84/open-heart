import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";
import { api } from "../../../../convex/_generated/api";
import { ConvexHttpClient } from "convex/browser";

// Initialize Convex client
const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

// Admin emails - these users will get admin role
const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

export async function POST(req: Request) {
    // Get the webhook secret from environment
    const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

    if (!WEBHOOK_SECRET) {
        throw new Error("Please add CLERK_WEBHOOK_SECRET to .env.local");
    }

    // Get headers
    const headerPayload = await headers();
    const svix_id = headerPayload.get("svix-id");
    const svix_timestamp = headerPayload.get("svix-timestamp");
    const svix_signature = headerPayload.get("svix-signature");

    // If there are no headers, error out
    if (!svix_id || !svix_timestamp || !svix_signature) {
        return new Response("Error: Missing svix headers", {
            status: 400,
        });
    }

    // Get body
    const payload = await req.json();
    const body = JSON.stringify(payload);

    // Create new Svix instance with secret
    const wh = new Webhook(WEBHOOK_SECRET);

    let evt: WebhookEvent;

    // Verify payload with headers
    try {
        evt = wh.verify(body, {
            "svix-id": svix_id,
            "svix-timestamp": svix_timestamp,
            "svix-signature": svix_signature,
        }) as WebhookEvent;
    } catch (err) {
        console.error("Error: Could not verify webhook:", err);
        return new Response("Error: Verification error", {
            status: 400,
        });
    }

    // Handle the webhook
    const eventType = evt.type;

    if (eventType === "user.created" || eventType === "user.updated") {
        const { id, email_addresses, first_name, last_name, image_url } = evt.data;

        const email = email_addresses[0]?.email_address;
        if (!email) {
            return new Response("Error: No email found", { status: 400 });
        }

        const name = [first_name, last_name].filter(Boolean).join(" ") || email.split("@")[0];

        // Determine role based on email
        const role = ADMIN_EMAILS.includes(email.toLowerCase()) ? "admin" : "viewer";

        try {
            await convex.mutation(api.users.createOrUpdate, {
                clerkId: id,
                name,
                email,
                imageUrl: image_url,
                role,
            });

            console.log(`User ${id} ${eventType === "user.created" ? "created" : "updated"} with role: ${role}`);
        } catch (error) {
            console.error("Error syncing user to Convex:", error);
            return new Response("Error: Failed to sync user", { status: 500 });
        }
    }

    if (eventType === "user.deleted") {
        const { id } = evt.data;

        if (!id) {
            return new Response("Error: No user ID", { status: 400 });
        }

        try {
            // Get user by Clerk ID
            const user = await convex.query(api.users.getByClerkId, { clerkId: id });

            if (user) {
                await convex.mutation(api.users.delete_, { userId: user._id });
                console.log(`User ${id} deleted`);
            }
        } catch (error) {
            console.error("Error deleting user from Convex:", error);
            return new Response("Error: Failed to delete user", { status: 500 });
        }
    }

    return new Response("Webhook processed successfully", { status: 200 });
}
