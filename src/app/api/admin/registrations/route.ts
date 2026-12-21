import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { sql } from "@/lib/db";

export const runtime = "nodejs";

type Row = {
  id: number;
  created_at: string;
  name: string;
  phone: string;
  email: string | null;
  instagram: string | null;
  business: string;
  intent: string;
  comment: string | null;
};

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Нужен вход организатора." }, { status: 401 });
  }

  const rows = await sql<Row>(
    `select id, created_at, name, phone, email, instagram, business, intent, comment
     from registrations
     order by created_at desc
     limit 500`,
  );

  return NextResponse.json({ registrations: rows });
}
