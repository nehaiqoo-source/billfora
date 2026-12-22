import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCountry, type CountryCode } from "@/lib/countries";
import { getRequestUser } from "@/lib/request-user";
import { INVOICE_LANGUAGE_CODES } from "@/lib/invoice-i18n";
import { newShareToken, serializeInvoice } from "@/lib/invoice-serialize";

const isoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD");

const clientSchema = z.object({
  name: z.string().trim().max(200),
  email: z.string().max(200).optional().default(""),
  phone: z.string().max(50).optional().default(""),
  addressLine1: z.string().max(200).optional().default(""),
  addressLine2: z.string().max(200).optional().default(""),
  city: z.string().max(100).optional().default(""),
  state: z.string().max(100).optional().default(""),
  postalCode: z.string().max(30).optional().default(""),
  country: z.string().max(100).optional().default(""),
  taxId: z.string().max(100).optional().default(""),
});

const lineSchema = z.object({
  id: z.string().min(1).max(100),
  description: z.string().max(500),
  quantity: z.number().finite().min(0).max(1_000_000),
  rate: z.number().finite().min(0).max(100_000_000),
  taxRate: z.number().finite().min(0).max(100),
  hsn: z.string().max(30).optional(),
});

const createSchema = z.object({
  status: z.enum(["draft", "sent", "paid"]),
  issueDate: isoDateSchema,
  dueDate: isoDateSchema,
  notes: z.string().max(5000).optional().default(""),
  interstate: z.boolean().optional().default(false),
  language: z.enum(INVOICE_LANGUAGE_CODES).optional().default("en"),
  client: clientSchema,
  items: z.array(lineSchema).min(1).max(200),
});

export async function GET(req: Request) {
  const user = await getRequestUser(req);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [business, rows] = await Promise.all([
    prisma.business.findUnique({ where: { userId: user.id } }),
    prisma.invoice.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return NextResponse.json({
    business,
    invoices: rows.map(serializeInvoice),
    nextInvoiceSeq: business?.nextInvoiceSeq ?? 1,
    plan: user.plan,
  });
}

export async function POST(req: Request) {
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

  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid invoice" }, { status: 400 });
  }

  const shouldShare =
    parsed.data.status === "sent" || parsed.data.status === "paid";
  const shareToken = shouldShare ? newShareToken() : null;

  const result = await prisma.$transaction(async (tx) => {
    const business = await tx.business.findUnique({
      where: { userId: user.id },
    });
    if (!business) {
      return {
        error: "Save your business profile before creating an invoice",
        status: 400 as const,
      };
    }

    if (user.plan === "free") {
      const now = new Date();
      const startUtc = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)
      );
      const count = await tx.invoice.count({
        where: { userId: user.id, createdAt: { gte: startUtc } },
      });
      if (count >= 15) {
        return {
          error:
            "Free plan allows 15 invoices this month. Upgrade on the Account page when paid plans are live.",
          status: 402 as const,
        };
      }
    }

    const pack = getCountry(business.countryCode as CountryCode);
    const updatedBiz = await tx.business.update({
      where: { userId: user.id },
      data: { nextInvoiceSeq: { increment: 1 } },
      select: { nextInvoiceSeq: true },
    });
    const seq = updatedBiz.nextInvoiceSeq - 1;
    const number = `${pack.numberPrefix}${String(seq).padStart(4, "0")}`;

    const created = await tx.invoice.create({
      data: {
        userId: user.id,
        number,
        status: parsed.data.status,
        issueDate: parsed.data.issueDate,
        dueDate: parsed.data.dueDate,
        notes: parsed.data.notes ?? "",
        interstate: parsed.data.interstate ?? false,
        language: parsed.data.language ?? "en",
        clientJson: JSON.stringify(parsed.data.client),
        itemsJson: JSON.stringify(parsed.data.items),
        shareToken,
        sharedAt: shareToken ? new Date() : null,
      },
    });
    return { invoice: created };
  });

  if ("error" in result) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status }
    );
  }

  return NextResponse.json(
    { invoice: serializeInvoice(result.invoice) },
    { status: 201 }
  );
}
