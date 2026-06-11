import { NextResponse } from "next/server";
import {
  readJsonFile,
  writeJsonFile,
  EMAILS_FILE,
  sendRealEmail,
} from "@/lib/data";
import { SimulatedEmail } from "@/types";

export async function POST(req: Request) {
  try {
    const { toEmail, subject, bodyHtml, bookingId, type, tourCode } =
      await req.json();
    const newEmail: SimulatedEmail = {
      id: `mail-${Date.now()}`,
      bookingId: bookingId || `manual-${Date.now()}`,
      toEmail: toEmail || "developer@example.com",
      subject: subject || "Test automated Our Trip alert",
      bodyHtml: bodyHtml || "<h3>Test HTML message</h3>",
      sentAt: new Date().toISOString(),
      read: false,
      type: type || "welcome",
      tourCode: tourCode || "GENERAL",
    };

    const emails = await readJsonFile<SimulatedEmail[]>(EMAILS_FILE, []);
    emails.push(newEmail);
    await writeJsonFile(EMAILS_FILE, emails);

    const res = await sendRealEmail(
      newEmail.toEmail,
      newEmail.subject,
      newEmail.bodyHtml,
    );
    if (!res.success) {
      console.log(`[Email] Could not send via SMTP: ${res.error}`);
      return NextResponse.json(
        { error: `SMTP mail failed: ${res.error}` },
        { status: 500 },
      );
    } else {
      console.log(
        `[Email] Successfully delivered SMTP mail. Simulated: ${res.simulated}`,
      );
    }

    return NextResponse.json(
      { ...newEmail, emailSent: res.success, simulated: res.simulated },
      { status: 201 },
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to trigger email notification." },
      { status: 500 },
    );
  }
}
