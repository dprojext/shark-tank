import { PrismaClient, Role, VerificationStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create Super Admin
  const superAdminPassword = await bcrypt.hash("Imperial#2026!", 12);
  const superAdmin = await prisma.user.upsert({
    where: { email: "imperial@sharktank.io" },
    update: {},
    create: {
      email: "imperial@sharktank.io",
      password: superAdminPassword,
      name: "Imperial Admin",
      role: Role.SUPER_ADMIN,
      verificationStatus: VerificationStatus.VERIFIED,
      isActive: true
    }
  });
  console.log("✓ Super Admin created:", superAdmin.email);

  // Create Admin
  const adminPassword = await bcrypt.hash("Admin#2026!", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@sharktank.io" },
    update: {},
    create: {
      email: "admin@sharktank.io",
      password: adminPassword,
      name: "Platform Admin",
      role: Role.ADMIN,
      verificationStatus: VerificationStatus.VERIFIED,
      isActive: true
    }
  });
  console.log("✓ Admin created:", admin.email);

  // Create Safety Officer
  const safetyPassword = await bcrypt.hash("Safety#2026!", 12);
  const safetyOfficer = await prisma.user.upsert({
    where: { email: "safety@sharktank.io" },
    update: {},
    create: {
      email: "safety@sharktank.io",
      password: safetyPassword,
      name: "Safety Command",
      role: Role.SAFETY_OFFICER,
      verificationStatus: VerificationStatus.VERIFIED,
      isActive: true
    }
  });
  console.log("✓ Safety Officer created:", safetyOfficer.email);

  // Create Companions
  const companionPassword = await bcrypt.hash("Companion#2026!", 12);
  
  const ayla = await prisma.user.upsert({
    where: { email: "ayla@sharktank.io" },
    update: {},
    create: {
      email: "ayla@sharktank.io",
      password: companionPassword,
      name: "Ayla Moreau",
      role: Role.COMPANION,
      verificationStatus: VerificationStatus.VERIFIED,
      isActive: true,
      companionProfile: {
        create: {
          tagline: "Cultural Curator",
          bio: "Specializes in gallery evenings, architectural tours, and refined dining dialogue.",
          specialties: ["Art", "Architecture", "Fine Dining", "Wine"],
          languages: ["English", "French", "Italian"],
          hourlyRate: 500,
          halfDayRate: 1800,
          fullDayRate: 3200,
          availableCities: ["Paris", "Milan", "London", "New York"],
          isAvailable: true
        }
      }
    }
  });

  const mateo = await prisma.user.upsert({
    where: { email: "mateo@sharktank.io" },
    update: {},
    create: {
      email: "mateo@sharktank.io",
      password: companionPassword,
      name: "Mateo Vance",
      role: Role.COMPANION,
      verificationStatus: VerificationStatus.VERIFIED,
      isActive: true,
      companionProfile: {
        create: {
          tagline: "Lifestyle Strategist",
          bio: "Expert in private members clubs, regatta weekends, and mindful escapes.",
          specialties: ["Yachting", "Golf", "Private Clubs", "Wellness"],
          languages: ["English", "Spanish", "Portuguese"],
          hourlyRate: 600,
          halfDayRate: 2200,
          fullDayRate: 4000,
          availableCities: ["Monaco", "Dubai", "Miami", "Singapore"],
          isAvailable: true
        }
      }
    }
  });

  const sora = await prisma.user.upsert({
    where: { email: "sora@sharktank.io" },
    update: {},
    create: {
      email: "sora@sharktank.io",
      password: companionPassword,
      name: "Sora Tanaka",
      role: Role.COMPANION,
      verificationStatus: VerificationStatus.VERIFIED,
      isActive: true,
      companionProfile: {
        create: {
          tagline: "Culinary Liaison",
          bio: "Guides bespoke tasting menus and cross-cultural dining etiquette.",
          specialties: ["Gastronomy", "Tea Ceremony", "Sake", "Omakase"],
          languages: ["English", "Japanese", "Mandarin"],
          hourlyRate: 450,
          halfDayRate: 1600,
          fullDayRate: 2800,
          availableCities: ["Tokyo", "Kyoto", "Hong Kong", "Singapore"],
          isAvailable: true
        }
      }
    }
  });
  console.log("✓ Companions created: Ayla, Mateo, Sora");

  // Create Member
  const memberPassword = await bcrypt.hash("Member#2026!", 12);
  const member = await prisma.user.upsert({
    where: { email: "guest@sharktank.io" },
    update: {},
    create: {
      email: "guest@sharktank.io",
      password: memberPassword,
      name: "Distinguished Guest",
      role: Role.MEMBER,
      verificationStatus: VerificationStatus.VERIFIED,
      isActive: true,
      memberProfile: {
        create: {
          tier: "GILDED",
          preferences: ["Fine Dining", "Art", "Opera"]
        }
      }
    }
  });
  console.log("✓ Member created:", member.email);

  // Create Venues
  const venues = await Promise.all([
    prisma.venue.upsert({
      where: { id: "venue-1" },
      update: {},
      create: {
        id: "venue-1",
        name: "The Obsidian Room",
        address: "88 Park Lane",
        city: "London",
        country: "United Kingdom",
        type: "Private Dining",
        description: "An exclusive private dining experience with Michelin-starred cuisine.",
        isApproved: true
      }
    }),
    prisma.venue.upsert({
      where: { id: "venue-2" },
      update: {},
      create: {
        id: "venue-2",
        name: "Galerie Noir",
        address: "12 Rue de Rivoli",
        city: "Paris",
        country: "France",
        type: "Art Gallery",
        description: "Contemporary art space with private viewing rooms.",
        isApproved: true
      }
    }),
    prisma.venue.upsert({
      where: { id: "venue-3" },
      update: {},
      create: {
        id: "venue-3",
        name: "Sentosa House",
        address: "1 Cove Drive",
        city: "Singapore",
        country: "Singapore",
        type: "Resort",
        description: "Ultra-luxury beachfront resort with private cabanas.",
        isApproved: true
      }
    })
  ]);
  console.log("✓ Venues created:", venues.length);

  // Create Platform Settings
  await prisma.platformSettings.upsert({
    where: { id: "settings-1" },
    update: {},
    create: {
      id: "settings-1",
      commissionRate: 0.15,
      minBookingHours: 2,
      escrowHoldDays: 3,
      safetyCheckInterval: 60
    }
  });
  console.log("✓ Platform settings configured");

  console.log("\n🎉 Seeding complete!\n");
  console.log("Demo Accounts:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("Super Admin:    imperial@sharktank.io     / Imperial#2026!");
  console.log("Admin:          admin@sharktank.io        / Admin#2026!");
  console.log("Safety Officer: safety@sharktank.io       / Safety#2026!");
  console.log("Companion:      ayla@sharktank.io         / Companion#2026!");
  console.log("Member:         guest@sharktank.io        / Member#2026!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
