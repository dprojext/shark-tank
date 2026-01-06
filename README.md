# Shark Tank · Private Social Companions

A luxury, invite-only platform connecting verified adults for paid social companionship experiences such as dinners, events, and lifestyle engagements.

## Tech Stack

- **Frontend:** Next.js 14 (App Router) + TypeScript
- **Styling:** Custom CSS (dark luxury theme with gold accents)
- **Authentication:** NextAuth.js with credentials provider
- **Database:** PostgreSQL with Prisma ORM
- **Deployment:** Traditional Node.js server (Supabase-ready)

## Features

- ✅ Invite-only onboarding
- ✅ Identity verification system
- ✅ Tasteful companion profiles
- ✅ Time-based booking (hour, half-day, full-day)
- ✅ Platform-approved venues
- ✅ Escrow payments with commission tracking
- ✅ Encrypted in-app messaging
- ✅ Safety check-ins & panic button
- ✅ Role-based dashboards

## User Roles

| Role | Access |
|------|--------|
| **Super Admin** | Full control, commissions, venues, audits, escrow management |
| **Admin** | Verification, moderation, disputes |
| **Safety Officer** | Digital safety monitoring, panic alerts, check-ins |
| **Companion** | Profile management, availability, accept bookings |
| **Member** | Browse companions, request bookings |

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database (local or cloud)
- npm or yarn

### Installation

```bash
# Navigate to project
cd shark-tank

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL

# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed demo data
npm run db:seed

# Start development server
npm run dev
```


### Environment Variables

Create a `.env` file:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/sharktank?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

## Demo Accounts

After running the seed script, use these credentials to log in:

| Role | Email | Password |
|------|-------|----------|
| **Super Admin** | `imperial@sharktank.io` | `Imperial#2026!` |
| **Admin** | `admin@sharktank.io` | `Admin#2026!` |
| **Safety Officer** | `safety@sharktank.io` | `Safety#2026!` |
| **Companion** | `ayla@sharktank.io` | `Companion#2026!` |
| **Member** | `guest@sharktank.io` | `Member#2026!` |

## Project Structure

```
shark-tank/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Demo data seeder
├── src/
│   ├── app/
│   │   ├── api/auth/      # NextAuth API routes
│   │   ├── dashboard/     # Role-based dashboard pages
│   │   ├── login/         # Login page
│   │   ├── request-invite/# Invitation request page
│   │   ├── globals.css    # Global styles
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Landing page
│   ├── components/
│   │   └── DashboardLayout.tsx
│   ├── lib/
│   │   ├── auth.ts        # NextAuth configuration
│   │   ├── content.ts     # Static content
│   │   └── db.ts          # Prisma client
│   └── types/
│       └── next-auth.d.ts # Type extensions
├── .env                   # Environment variables
├── package.json
└── README.md
```

## Dashboard Pages

- `/dashboard` - Main dashboard with role-specific stats
- `/dashboard/users` - User management (Admin+)
- `/dashboard/companions` - Companion directory
- `/dashboard/bookings` - Booking management
- `/dashboard/venues` - Venue management (Admin+)
- `/dashboard/escrow` - Escrow tracking (Super Admin)
- `/dashboard/alerts` - Safety alerts (Safety Officer)
- `/dashboard/messages` - Encrypted messaging
- `/dashboard/browse` - Browse companions (Members)

## Safety Features

- **Panic Button:** Available for Companions and Members during engagements
- **Safety Check-ins:** Periodic wellness confirmations
- **Real-time Monitoring:** Safety Officers track active engagements
- **Encrypted Chat:** End-to-end encrypted messaging

## Important Notes

⚠️ This platform is designed for **social companionship only**:
- No sexual services
- No explicit content
- No nudity
- Focus on safety, consent, privacy, and premium lifestyle experiences

## License

Private and confidential. All rights reserved.

