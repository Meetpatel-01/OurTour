import { NextResponse } from "next/server";
import {
  readJsonFile,
  writeJsonFile,
  BOOKINGS_FILE,
  EMAILS_FILE,
} from "@/lib/data";
import { Booking, SimulatedEmail } from "@/types";

export const dynamic = "force-dynamic";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const p = await params;
    const { id } = p;
    const bookings = await readJsonFile<Booking[]>(BOOKINGS_FILE, []);
    const updatedBookings = bookings.filter((b) => b.id !== id);

    if (bookings.length === updatedBookings.length) {
      return NextResponse.json(
        { error: "Booking not found." },
        { status: 404 },
      );
    }

    await writeJsonFile(BOOKINGS_FILE, updatedBookings);

    const emails = await readJsonFile<SimulatedEmail[]>(EMAILS_FILE, []);
    const updatedEmails = emails.filter((e) => e.bookingId !== id);
    await writeJsonFile(EMAILS_FILE, updatedEmails);

    return NextResponse.json({
      success: true,
      message: "Booking and tour record deleted successfully.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Failed to delete booking: " + err.message },
      { status: 500 },
    );
  }
}
