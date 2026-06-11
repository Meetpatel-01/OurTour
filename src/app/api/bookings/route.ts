import { NextResponse } from "next/server";
import {
  readJsonFile,
  writeJsonFile,
  BOOKINGS_FILE,
  getGemini,
} from "@/lib/data";
import { tours } from "@/data/tours";
import { Booking } from "@/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const bookings = await readJsonFile<Booking[]>(BOOKINGS_FILE, []);
  return NextResponse.json(bookings);
}

export async function POST(req: Request) {
  try {
    const bookingInput = (await req.json()) as Partial<Booking>;
    if (!bookingInput.tourId || !bookingInput.traveler?.email) {
      return NextResponse.json(
        { error: "Missing required booking details." },
        { status: 400 },
      );
    }

    const selectedTour =
      tours.find((t) => t.id === bookingInput.tourId) ||
      (bookingInput as any).tourSnapshot;
    if (!selectedTour) {
      return NextResponse.json(
        { error: "Tour code not found." },
        { status: 404 },
      );
    }

    const adults = bookingInput.adultsCount || 1;
    const children = bookingInput.childrenCount || 0;
    const price = selectedTour.discountPrice || selectedTour.pricePerPerson;

    const duration = selectedTour.durationDays;
    const guideCost = bookingInput.guideRequired
      ? 50 * (adults + children) * duration
      : 0;
    const baseCost = price * adults + price * 0.75 * children;
    const totalCost = baseCost + guideCost;

    const randomRef = `TGA-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const start = bookingInput.startDate
      ? new Date(bookingInput.startDate)
      : new Date();
    const end = new Date(start);
    end.setDate(start.getDate() + (duration > 1 ? duration - 1 : 0));

    const newBooking: Booking = {
      id: `book-${Date.now()}`,
      tourId: selectedTour.id,
      tourTitle: selectedTour.title,
      tourTagline: selectedTour.tagline,
      tourCode: selectedTour.code,
      mainImage: selectedTour.mainImage,
      bookingRef: randomRef,
      pricePerPerson: price,
      startDate: bookingInput.startDate || start.toISOString().split("T")[0],
      endDate: bookingInput.endDate || end.toISOString().split("T")[0],
      adultsCount: adults,
      childrenCount: children,
      roomType: bookingInput.roomType || "Twin sharing",
      guideRequired: !!bookingInput.guideRequired,
      specialRequests: bookingInput.specialRequests || "",
      traveler: {
        firstName: bookingInput.traveler.firstName || "John",
        lastName: bookingInput.traveler.lastName || "Doe",
        email: bookingInput.traveler.email || "client@example.com",
        phone: bookingInput.traveler.phone || "N/A",
        nationality: bookingInput.traveler.nationality || "N/A",
        passportNumber: bookingInput.traveler.passportNumber || "N/A",
        gender: bookingInput.traveler.gender || "Male",
        age: bookingInput.traveler.age || 30,
      },
      totalCost,
      baseCost,
      guideCost,
      durationDays: selectedTour.durationDays,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
      itinerary: selectedTour.itinerary,
      whatsIncluded: selectedTour.whatsIncluded,
      citiesCovered: selectedTour.citiesCovered,
      destinationCountry: selectedTour.destinationCountry,
    };

    let aiFlyerDescription = `Welcome to the vacation of a lifetime! Get ready to explore the stunning wonders of ${selectedTour.destinationCountry}. From high cultural experiences in cities like ${selectedTour.citiesCovered.join(", ")} to boutique stays and local culinary treats, your upcoming tour is crafted to deliver unmatched stories. Pack your spirit of adventure!`;
    let aiTravelerTips = `1. Ensure your passport has at least 6 months validity from entry. \n2. Bring a lightweight raincoat for local showers. \n3. Stay hydrated during city walking tours.`;

    const ai = getGemini();
    if (ai) {
      try {
        const prompt = `You are a world-class travel curator for Our Trip. Write a brief, captivating, poetic invitation paragraph (max 100 words)...`;
        const tipsPrompt = `Create a list of 3 hyper-personalized and fun local travel tips (like food secrets, weather, dress, or custom culture hints) for a traveler of nationality ${newBooking.traveler.nationality} going on a ${duration}-day "${selectedTour.title}" tour of ${selectedTour.destinationCountry}. The traveler has special requests: "${newBooking.specialRequests || "None"}". Keep each tip friendly, informative, under 30 words, and formatted as a bulleted list.`;

        const [flyerRes, tipsRes] = await Promise.all([
          ai.models.generateContent({
            model: "gemini-1.5-flash",
            contents: prompt,
          }),
          ai.models.generateContent({
            model: "gemini-1.5-flash",
            contents: tipsPrompt,
          }),
        ]);

        if (flyerRes?.text) aiFlyerDescription = flyerRes.text.trim();
        if (tipsRes?.text) aiTravelerTips = tipsRes.text.trim();
      } catch (gemError: any) {
        console.warn(
          `Gemini generation failed: ${gemError.message || "Unknown error"}. Using graceful backup text.`,
        );
      }
    }

    newBooking.aiFlyerDescription = aiFlyerDescription;
    newBooking.aiTravelerTips = aiTravelerTips;

    const bookings = await readJsonFile<Booking[]>(BOOKINGS_FILE, []);
    bookings.push(newBooking);
    await writeJsonFile(BOOKINGS_FILE, bookings);

    return NextResponse.json(
      { booking: newBooking, emailSent: false },
      { status: 201 },
    );
  } catch (err: any) {
    console.error("Booking failed:", err);
    return NextResponse.json(
      { error: "Could not record tour booking. " + err.message },
      { status: 500 },
    );
  }
}
