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

    const { tagline, bio, specialties, languages, hourlyRate, halfDayRate, fullDayRate, cities } = await request.json();

    if (!tagline || !bio) {
      return NextResponse.json({ error: "Tagline and bio are required" }, { status: 400 });
    }

    // Check if companion profile exists
    const existingProfile = await prisma.companionProfile.findUnique({
      where: { userId: session.user.id }
    });

    if (existingProfile) {
      // Update existing profile
      await prisma.companionProfile.update({
        where: { userId: session.user.id },
        data: {
          tagline,
          bio,
          specialties: specialties || [],
          languages: languages || [],
          hourlyRate: hourlyRate || 0,
          halfDayRate: halfDayRate || 0,
          fullDayRate: fullDayRate || 0,
          availableCities: cities || [],
          isAvailable: true
        }
      });
    } else {
      // Create new profile
      await prisma.companionProfile.create({
        data: {
          userId: session.user.id,
          tagline,
          bio,
          specialties: specialties || [],
          languages: languages || [],
          hourlyRate: hourlyRate || 0,
          halfDayRate: halfDayRate || 0,
          fullDayRate: fullDayRate || 0,
          availableCities: cities || [],
          isAvailable: true
        }
      });
    }

    // Update user onboarding status
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        onboardingStatus: "ACTIVE"
      }
    });

    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: "PROFILE_COMPLETED",
        entity: "CompanionProfile",
        entityId: session.user.id,
        metadata: { completedAt: new Date().toISOString() }
      }
    });

    return NextResponse.json({ success: true, message: "Profile completed successfully" });
  } catch (error) {
    console.error("Error completing profile:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
