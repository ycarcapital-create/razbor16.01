import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { parseRegistration } from "@/lib/registration";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Проверьте заполнение формы." }, { status: 400 });
  }

  const parsed = parseRegistration(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const ip = clientIp(request);
  const ipHash = createHash("sha256").update(ip).digest("hex");

  try {
    const recent = await sql<{ count: string }>(
      `select count(*)::text as count
       from registrations
       where ip_hash = $1 and created_at > now() - interval '1 hour'`,
      [ipHash],
    );
    if (Number(recent[0]?.count ?? 0) >= 5) {
      return NextResponse.json(
        { error: "Слишком много заявок. Попробуйте позже." },
        { status: 429 },
      );
    }

    await sql(
      `insert into registrations
        (name, phone, email, instagram, business, intent, comment, ip_hash)
       values ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        parsed.data.name,
        parsed.data.phone,
        parsed.data.email,
        parsed.data.instagram || null,
        parsed.data.business,
        parsed.data.intent,
        parsed.data.comment || null,
        ipHash,
      ],
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("registrations_email_uidx") || message.includes("duplicate key")) {
      return NextResponse.json(
        { error: "Эта почта уже зарегистрирована." },
        { status: 409 },
      );
    }
    return NextResponse.json({ error: "Не удалось сохранить заявку." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}
