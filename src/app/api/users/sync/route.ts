'use server'
import { auth, clerkClient } from "@clerk/nextjs/server";
import { prisma } from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req:Request) {

  try {
    // console.log("POST /api/users/sync called");
    console.log("sync called!")
    const { userId } = await auth();
     console.log("Authenticated userId:", userId);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    // 🔑 IMPORTANT : clerkClient() est une fonction async
    const client = await clerkClient();
    const user = await client.users.getUser(userId);
    // console.log("Clerk user:", user);

    const email = user.emailAddresses[0]?.emailAddress ?? null;
    const name = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();

    const exists = await prisma.user.findUnique({
      where: { clerkUserId: userId },
    });
     console.log("User exists in DB?", exists);

    if (!exists) {
      await prisma.user.create({
        data: {
          clerkUserId: userId,
          email,
          name,
        },
      });
      console.log("User created in DB");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("SYNC USER ERROR 👉", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
