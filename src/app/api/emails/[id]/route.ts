import { NextResponse } from "next/server";
import { readJsonFile, writeJsonFile, EMAILS_FILE } from "@/lib/data";
import { SimulatedEmail } from "@/types";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const p = await params;
    const { id } = p;
    const emails = await readJsonFile<SimulatedEmail[]>(EMAILS_FILE, []);
    const updatedEmails = emails.filter((e) => e.id !== id);
    if (emails.length === updatedEmails.length) {
      return NextResponse.json({ error: "Email not found." }, { status: 404 });
    }
    await writeJsonFile(EMAILS_FILE, updatedEmails);
    return NextResponse.json({
      success: true,
      message: "Email deleted successfully.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Failed to delete email: " + err.message },
      { status: 500 },
    );
  }
}
