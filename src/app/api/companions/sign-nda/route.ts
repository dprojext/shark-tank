import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== "COMPANION") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { signature } = await request.json();

    if (!signature || signature.trim().length < 2) {
      return NextResponse.json({ error: "Valid signature required" }, { status: 400 });
    }

    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        ndaSignedAt: new Date(),
        onboardingStatus: "NDA_SIGNED"
      }
    });

    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: "NDA_SIGNED",
        entity: "User",
        entityId: session.user.id,
        metadata: { signatureName: signature, signedAt: new Date().toISOString() }
      }
    });

    return NextResponse.json({ success: true, message: "NDA signed successfully" });
  } catch (error) {
    console.error("Error signing NDA:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
