import {
  PrismaClient,
  SubscriptionStatus,
  UserRole,
  DrawStatus,
  PaymentStatus,
  WinnerStatus,
  VerificationStatus,
} from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminId = "user_admin";
  const memberId = "user_member";

  const [foundationPlan, impactPlan, charityOne, charityTwo] = await Promise.all([
    prisma.subscriptionPlan.upsert({
      where: { slug: "foundation" },
      update: {},
      create: {
        name: "Foundation",
        slug: "foundation",
        description: "Entry subscription plan for platform members.",
        priceAmount: 150000,
        currency: "INR",
        interval: "month",
        sortOrder: 1,
        features: ["Monthly draw entry", "Charity support", "Member dashboard"],
      },
    }),
    prisma.subscriptionPlan.upsert({
      where: { slug: "impact-plus" },
      update: {},
      create: {
        name: "Impact Plus",
        slug: "impact-plus",
        description: "Enhanced subscription with additional benefits.",
        priceAmount: 250000,
        currency: "INR",
        interval: "month",
        sortOrder: 2,
        features: ["Priority support", "Monthly draw entry", "Enhanced charity visibility"],
      },
    }),
    prisma.charity.upsert({
      where: { slug: "green-futures-trust" },
      update: {},
      create: {
        name: "Green Futures Trust",
        slug: "green-futures-trust",
        description: "Supports community-led environmental and youth programs.",
        countryCode: "IN",
        websiteUrl: "https://example.org/green-futures",
        isFeatured: true,
        sortOrder: 1,
      },
    }),
    prisma.charity.upsert({
      where: { slug: "fairways-for-good" },
      update: {},
      create: {
        name: "Fairways for Good",
        slug: "fairways-for-good",
        description: "Funds local education and neighborhood development initiatives.",
        countryCode: "IN",
        websiteUrl: "https://example.org/fairways-for-good",
        isFeatured: true,
        sortOrder: 2,
      },
    }),
  ]);

  const admin = await prisma.user.upsert({
    where: { id: adminId },
    update: {
      email: "admin@example.com",
      role: UserRole.ADMIN,
      selectedCharityId: charityOne.id,
    },
    create: {
      id: adminId,
      email: "admin@example.com",
      role: UserRole.ADMIN,
      selectedCharityId: charityOne.id,
      profile: {
        create: {
          firstName: "Admin",
          lastName: "User",
          locale: "en",
          timezone: "UTC",
        },
      },
    },
    include: {
      profile: true,
    },
  });

  const member = await prisma.user.upsert({
    where: { id: memberId },
    update: {
      email: "member@example.com",
      role: UserRole.MEMBER,
      selectedCharityId: charityTwo.id,
    },
    create: {
      id: memberId,
      email: "member@example.com",
      role: UserRole.MEMBER,
      selectedCharityId: charityTwo.id,
      profile: {
        create: {
          firstName: "Sample",
          lastName: "Member",
          locale: "en",
          timezone: "UTC",
        },
      },
    },
  });

  const subscription = await prisma.userSubscription.upsert({
    where: { userId: member.id },
    update: {},
    create: {
      userId: member.id,
      planId: foundationPlan.id,
      status: SubscriptionStatus.ACTIVE,
      startAt: new Date(),
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      autoRenew: true,
    },
  });

  const payment = await prisma.payment.create({
    data: {
      subscriptionId: subscription.id,
      planId: foundationPlan.id,
      amount: foundationPlan.priceAmount,
      currency: foundationPlan.currency,
      status: PaymentStatus.SUCCEEDED,
      provider: "razorpay",
      providerPaymentId: "pay_seed_001",
      providerOrderId: "order_seed_001",
      providerSignature: "signature_seed_001",
      paidAt: new Date(),
    },
  });

  await prisma.charityContribution.create({
    data: {
      userId: member.id,
      charityId: charityTwo.id,
      paymentId: payment.id,
      subscriptionId: subscription.id,
      amount: 25000,
      currency: "INR",
      status: "SENT",
      note: "Seed contribution from subscription cycle",
    },
  });

  const draw = await prisma.draw.create({
    data: {
      periodKey: "2026-06",
      drawMonth: 6,
      drawYear: 2026,
      status: DrawStatus.COMPLETED,
      scheduledAt: new Date("2026-06-01T00:00:00.000Z"),
      openedAt: new Date("2026-06-01T00:00:00.000Z"),
      lockedAt: new Date("2026-06-20T00:00:00.000Z"),
      drawnAt: new Date("2026-06-21T00:00:00.000Z"),
      closedAt: new Date("2026-06-21T00:00:00.000Z"),
    },
  });

  const entry = await prisma.drawEntry.create({
    data: {
      drawId: draw.id,
      userId: member.id,
      entryNumber: 1,
      entrySource: "subscription",
      isBonusEntry: false,
    },
  });

  const winner = await prisma.winner.create({
    data: {
      drawId: draw.id,
      userId: member.id,
      drawEntryId: entry.id,
      position: 1,
      status: WinnerStatus.VERIFIED,
      prizeName: "Monthly Prize",
      prizeAmount: 500000,
      verificationStatus: VerificationStatus.VERIFIED,
      verifiedAt: new Date(),
    },
  });

  await prisma.winnerVerification.create({
    data: {
      winnerId: winner.id,
      status: VerificationStatus.VERIFIED,
      verificationToken: "verify_seed_001",
      reviewedByUserId: admin.id,
      reviewedAt: new Date(),
      verifiedAt: new Date(),
    },
  });

  await prisma.notification.create({
    data: {
      userId: member.id,
      type: "DRAW",
      title: "You are entered in the monthly draw",
      body: "Your active subscription gives you access to the monthly draw.",
      sentAt: new Date(),
    },
  });

  await prisma.auditLog.create({
    data: {
      actorUserId: admin.id,
      action: "CREATE",
      entityType: "Seed",
      entityId: "bootstrap",
      description: "Seed data created",
      metadata: {
        plans: [foundationPlan.slug, impactPlan.slug],
        charities: [charityOne.slug, charityTwo.slug],
      },
    },
  });

  await prisma.analyticsEvent.create({
    data: {
      userId: member.id,
      eventName: "seed.completed",
      source: "prisma-seed",
      properties: {
        plan: foundationPlan.slug,
        charity: charityTwo.slug,
      },
      occurredAt: new Date(),
    },
  });

  console.log({
    adminEmail: admin.email,
    memberEmail: member.email,
    planSlugs: [foundationPlan.slug, impactPlan.slug],
    charitySlugs: [charityOne.slug, charityTwo.slug],
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
