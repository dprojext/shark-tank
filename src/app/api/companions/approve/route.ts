import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !["SUPER_ADMIN", "ADMIN"].includes(session.user.role)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { userId, action } = await request.json();

    if (!userId || !["approve", "reject"].includes(action)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    if (action === "approve") {
      await prisma.user.update({
        where: { id: userId },
        data: {
          verificationStatus: "VERIFIED",
          onboardingStatus: "APPROVED_AWAITING_NDA"
        }
      });

      await prisma.auditLog.create({
        data: {
          userId: session.user.id,
          action: "COMPANION_APPROVED",
          entity: "User",
          entityId: userId,
          metadata: { approvedBy: session.user.email }
        }
      });

      return NextResponse.json({ success: true, message: "Companion approved, awaiting NDA signature" });
    } else {
      await prisma.user.update({
        where: { id: userId },
        data: {
          verificationStatus: "REJECTED",
          isActive: false
        }
      });

      await prisma.auditLog.create({
        data: {
          userId: session.user.id,
          action: "COMPANION_REJECTED",
          entity: "User",
          entityId: userId,
          metadata: { rejectedBy: session.user.email }
        }
      });

      return NextResponse.json({ success: true, message: "Companion application rejected" });
    }
  } catch (error) {
    console.error("Error processing companion approval:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
