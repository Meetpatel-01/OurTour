import { NextResponse } from "next/server";
import { readJsonFile, EMAILS_FILE } from "@/lib/data";
import { SimulatedEmail } from "@/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const emails = await readJsonFile<SimulatedEmail[]>(EMAILS_FILE, []);
  return NextResponse.json(emails);
}
