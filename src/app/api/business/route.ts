import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { COUNTRIES, type CountryCode } from "@/lib/countries";
import { getRequestUser } from "@/lib/request-user";

const COUNTRY_CODES = COUNTRIES.map((c) => c.code) as [
  CountryCode,
  ...CountryCode[],
];

const businessSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().max(200).optional().default(""),
  phone: z.string().max(50).optional().default(""),
  addressLine1: z.string().max(200).optional().default(""),
  addressLine2: z.string().max(200).optional().default(""),
  city: z.string().max(100).optional().default(""),
  state: z.string().max(100).optional().default(""),
  postalCode: z.string().max(30).optional().default(""),
  countryCode: z.enum(COUNTRY_CODES),
  taxId: z.string().max(100).optional().default(""),
  defaultTaxRate: z.number().finite().min(0).max(100),
});

export async function GET(req: Request) {
  const user = await getRequestUser(req);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const business = await prisma.business.findUnique({
    where: { userId: user.id },
  });

  return NextResponse.json({ business });
}

export async function PUT(req: Request) {
  const user = await getRequestUser(req);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = businessSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid business data" }, { status: 400 });
  }

  const data = parsed.data;
  const business = await prisma.business.upsert({
    where: { userId: user.id },
    create: {
      userId: user.id,
      ...data,
    },
    update: data,
  });

  return NextResponse.json({ business });
}
