import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/prisma/client";

export async function upsertUser() {
  try {
    const { userId } = await auth();
    if (!userId) return null;

    const clerkUser = await currentUser();
    if (!clerkUser) return null;

    const email = clerkUser.emailAddresses[0]?.emailAddress;
    if (!email) {
      console.error("No email found for user:", clerkUser.id);
      return null;
    }

    // Generate a unique username
    const baseUsername = clerkUser.username ?? email.split("@")[0] ?? "user";
    const username = await generateUniqueUsername(baseUsername, clerkUser.id);

    const user = await prisma.user.upsert({
      where: {
        clerkId: clerkUser.id,
      },
      create: {
        clerkId: clerkUser.id,
        username,
        imageUrl: clerkUser.imageUrl,
      },
      update: {
        username,
        imageUrl: clerkUser.imageUrl,
        // Update other fields that might change in Clerk
      },
    });

    return user;
  } catch (error) {
    console.error("Error upserting user:", error);
    return null;
  }
}

// Helper function to ensure unique usernames
async function generateUniqueUsername(baseUsername: string, clerkId: string): Promise<string> {
  // First, check if the base username is available (excluding current user)
  const existingUser = await prisma.user.findFirst({
    where: {
      username: baseUsername,
      NOT: {
        clerkId: clerkId,
      },
    },
  });

  if (!existingUser) {
    return baseUsername;
  }

  // If taken, try with numbers
  let counter = 1;
  let uniqueUsername = `${baseUsername}${counter}`;

  while (counter < 100) { // Prevent infinite loops
    const userExists = await prisma.user.findFirst({
      where: {
        username: uniqueUsername,
        NOT: {
          clerkId: clerkId,
        },
      },
    });

    if (!userExists) {
      return uniqueUsername;
    }

    counter++;
    uniqueUsername = `${baseUsername}${counter}`;
  }

  // Fallback: use timestamp
  return `${baseUsername}_${Date.now()}`;
}