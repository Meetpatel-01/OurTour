import { NextResponse } from "next/server";
import {
  readJsonFile,
  writeJsonFile,
  BOOKINGS_FILE,
  EMAILS_FILE,
  sendRealEmail,
} from "@/lib/data";
import { Booking, SimulatedEmail } from "@/types";
import { tours } from "@/data/tours";

export const dynamic = "force-dynamic";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const p = await params;
    const { id } = p;
    const { recipientEmail } = await req.json();

    const bookings = await readJsonFile<Booking[]>(BOOKINGS_FILE, []);
    const booking = bookings.find((b) => b.id === id);
    if (!booking) {
      return NextResponse.json(
        {
          error: `Booking record ${id} not found in database. Current database size: ${bookings.length}`,
        },
        { status: 404 },
      );
    }

    const targetEmail = recipientEmail || booking.traveler.email;
    // Synthesize the tour object using booking-level data if available, fallback to static tours
    const selectedTour = {
      title: booking.tourTitle,
      mainImage: booking.mainImage,
      destinationCountry:
        (booking as any).destinationCountry ||
        tours.find((t) => t.id === booking.tourId)?.destinationCountry ||
        "Asia",
      citiesCovered:
        booking.citiesCovered ||
        tours.find((t) => t.id === booking.tourId)?.citiesCovered ||
        [],
      itinerary:
        booking.itinerary ||
        tours.find((t) => t.id === booking.tourId)?.itinerary ||
        [],
      whatsIncluded:
        booking.whatsIncluded ||
        tours.find((t) => t.id === booking.tourId)?.whatsIncluded ||
        [],
      durationDays:
        booking.durationDays ||
        Math.ceil(
          (new Date(booking.endDate).getTime() -
            new Date(booking.startDate).getTime()) /
            (1000 * 60 * 60 * 24),
        ) + 1 ||
        1,
    };
    const duration = selectedTour.durationDays;

    const hostUrl = req.headers.get("host")
      ? (req.headers.get("host")?.includes("localhost")
          ? "http://"
          : "https://") + req.headers.get("host")
      : "";
    const absoluteImage =
      booking.mainImage &&
      (booking.mainImage.startsWith("http://") ||
        booking.mainImage.startsWith("https://"))
        ? booking.mainImage
        : hostUrl
          ? `${hostUrl}${booking.mainImage}`
          : booking.mainImage;

    const emailHtmlFile = `
      <div class="mobile-container" style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 680px; width: 100%; box-sizing: border-box; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 40px; overflow: hidden; color: #1e293b; box-shadow: 0 40px 100px rgba(0,0,0,0.1); background-color: #ffffff;">
        <!-- Premium Cover Header -->
        <div style="position: relative; height: 320px; overflow: hidden; background-color: #0f172a;">
          <img src="${absoluteImage}" referrerpolicy="no-referrer" alt="${booking.tourTitle}" style="width: 100%; height: 100%; object-fit: cover; display: block;" />
          <div style="position: absolute; inset: 0; background: linear-gradient(to top, #020617, transparent);"></div>
          <div style="position: absolute; bottom: 0; left: 0; right: 0; padding: 40px;">
            <div style="background-color: rgba(245, 158, 11, 0.2); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: 40px; display: inline-block; padding: 4px 14px; margin-bottom: 12px; backdrop-filter: blur(4px);">
              <p style="margin: 0; color: #f59e0b; font-size: 10px; font-weight: 900; letter-spacing: 0.3em; text-transform: uppercase;">TRAVEL VOUCHER & ITINERARY</p>
            </div>
            <h1 style="margin: 0; color: #ffffff; font-size: 42px; font-weight: 900; text-transform: uppercase; line-height: 1.1; letter-spacing: -0.02em;">${booking.tourTitle}</h1>
          </div>
        </div>
        
        <!-- Header Info Ribbon -->
        <div style="background-color: #020617; padding: 0 40px 40px 40px; color: #ffffff;">
          <table style="width: 100%; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 25px;" cellpadding="0" cellspacing="0">
            <tr>
              <td style="vertical-align: middle;">
                <div style="font-size: 11px; font-weight: 900; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.15em; margin-bottom: 4px;">CONFERENCE REGION</div>
                <div style="font-size: 18px; font-weight: 800; color: #ffffff;">${selectedTour.destinationCountry} • <span style="color: #94a3b8; font-weight: 400;">${duration} Days / ${Math.max(0, duration - 1)} Nights</span></div>
              </td>
              <td style="text-align: right; vertical-align: middle;">
                <div style="font-size: 11px; font-weight: 900; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.15em; margin-bottom: 4px;">BOOKING REF</div>
                <div style="font-family: 'Courier New', Courier, monospace; font-size: 28px; font-weight: 900; color: #f59e0b;">${booking.bookingRef}</div>
              </td>
            </tr>
          </table>
        </div>

        <!-- Body Content -->
        <div style="padding: 50px 40px;">
          
          <!-- AI Personalized Greet -->
          <div style="background-color: #f8fafc; border-radius: 24px; padding: 35px; border: 1px solid #f1f5f9; margin-bottom: 50px; position: relative;">
            <div style="font-size: 10px; font-weight: 900; color: #020617; text-transform: uppercase; letter-spacing: 0.25em; border-bottom: 1px solid #e2e8f0; padding-bottom: 15px; margin-bottom: 20px;">
              OFFICIAL INVITATION FOR PASSENGER: <span style="color: #f59e0b;">${booking.traveler.firstName.toUpperCase()} ${booking.traveler.lastName.toUpperCase()}</span>
            </div>
            <p style="font-size: 16px; line-height: 1.7; color: #475569; margin: 0; font-weight: 500; font-style: italic;">
              "${booking.aiFlyerDescription || "Your bespoke Asian journey is confirmed. Prepare for an immersive experience across cultural landmarks, serene landscapes, and curated local hidden gems."}"
            </p>
          </div>

          <!-- Quick Access Specs -->
          <div style="margin-bottom: 50px;">
             <table style="width: 100%; border-collapse: separate; border-spacing: 12px 0;" cellpadding="0" cellspacing="0">
               <tr>
                 <td style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 25px; width: 50%;">
                   <p style="margin: 0 0 8px 0; font-size: 9px; font-weight: 900; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.2em;">DEPARTURE WINDOW</p>
                   <p style="margin: 0; font-size: 18px; font-weight: 900; color: #0f172a;">${booking.startDate}</p>
                 </td>
                 <td style="background-color: #0f172a; border: 1px solid #1e293b; border-radius: 20px; padding: 25px; width: 50%;">
                   <p style="margin: 0 0 8px 0; font-size: 9px; font-weight: 900; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.2em;">TOTAL COST PAID</p>
                   <p style="margin: 0; font-size: 22px; font-weight: 900; color: #ffffff;">$${booking.totalCost.toLocaleString()}</p>
                 </td>
               </tr>
             </table>
          </div>

          <!-- Official Financial Ledger Section -->
          <div style="margin-bottom: 50px;">
            <h3 style="margin: 0 0 20px 0; font-size: 11px; font-weight: 900; color: #64748b; text-transform: uppercase; letter-spacing: 0.25em; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px;">ITEMIZED FINANCIAL LEDGER</h3>
            <div style="border: 2px solid #0f172a; border-radius: 20px; overflow: hidden;">
               <table style="width: 100%;" cellpadding="0" cellspacing="0">
                 <thead>
                   <tr style="background-color: #0f172a;">
                     <th style="padding: 15px 25px; text-align: left; font-size: 10px; font-weight: 900; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.1em;">Service Component</th>
                     <th style="padding: 15px 25px; text-align: right; font-size: 10px; font-weight: 900; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.1em;">Value (USD)</th>
                   </tr>
                 </thead>
                 <tbody style="font-size: 12px; font-weight: 600; color: #334155;">
                   <tr style="background-color: #ffffff;">
                     <td style="padding: 20px 25px; border-bottom: 1px solid #f1f5f9;">
                        Primary Tour Package: ${booking.tourTitle}
                        <div style="font-size: 9px; color: #94a3b8; text-transform: uppercase; margin-top: 4px;">Code: ${booking.tourCode} • Guest Count: ${booking.adultsCount + booking.childrenCount}</div>
                     </td>
                     <td style="padding: 20px 25px; text-align: right; border-bottom: 1px solid #f1f5f9; font-weight: 900;">$${((booking.adultsCount + booking.childrenCount) * booking.pricePerPerson).toLocaleString()}</td>
                   </tr>
                   ${
                     booking.guideRequired
                       ? `
                   <tr style="background-color: #ffffff;">
                     <td style="padding: 20px 25px; border-bottom: 1px solid #f1f5f9;">Professional Private Guide Svc.</td>
                     <td style="padding: 20px 25px; text-align: right; border-bottom: 1px solid #f1f5f9; font-weight: 900;">$${(booking.guideCost || 0).toLocaleString()}</td>
                   </tr>
                   `
                       : ""
                   }
                   <tr style="background-color: #f8fafc;">
                     <td style="padding: 20px 25px; border-bottom: 1px solid #f1f5f9; color: #94a3b8; text-transform: uppercase; font-size: 10px;">Applicable Taxes (GST/VAT)</td>
                     <td style="padding: 20px 25px; text-align: right; border-bottom: 1px solid #f1f5f9; color: #94a3b8;">0% ($0.00)</td>
                   </tr>
                   <tr style="background-color: #0f172a; color: #ffffff;">
                     <td style="padding: 25px 25px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em;">NET TOTAL PAYLOAD</td>
                     <td style="padding: 25px 25px; text-align: right; font-size: 20px; font-weight: 900;">$${booking.totalCost.toLocaleString()}</td>
                   </tr>
                 </tbody>
               </table>
            </div>
            <div style="text-align: center; margin-top: 15px;">
               <span style="font-size: 10px; font-weight: 900; color: #10b981; background-color: #ecfdf5; border: 1px solid #d1fae5; border-radius: 8px; padding: 6px 15px; text-transform: uppercase; letter-spacing: 0.15em;">VOUCHER PRE-PAID IN FULL ✓</span>
            </div>
          </div>

          <!-- FULL Itinerary Highlights -->
          <div style="margin-bottom: 50px;">
            <h3 style="margin: 0 0 25px 0; font-size: 11px; font-weight: 900; color: #64748b; text-transform: uppercase; letter-spacing: 0.3em; text-align: center; border-bottom: 2px solid #f1f5f9; padding-bottom: 15px;">AUTHENTIC JOURNEY CHRONICLE</h3>
            <table style="width: 100%;" cellpadding="0" cellspacing="0">
              ${selectedTour.itinerary
                .map(
                  (day) => `
                <tr>
                  <td style="padding: 20px 0; border-bottom: 1px solid #f8fafc; vertical-align: top; width: 60px;">
                    <div style="font-size: 12px; font-weight: 900; color: #ffffff; background-color: #0f172a; border-radius: 12px; width: 45px; height: 45px; line-height: 45px; text-align: center; border: 1px solid #1e293b; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">D${day.day}</div>
                  </td>
                  <td style="padding: 20px 0 20px 25px; border-bottom: 1px solid #f8fafc;">
                    <div style="font-size: 16px; font-weight: 900; color: #0f172a; margin-bottom: 8px; letter-spacing: -0.01em;">${day.title}</div>
                    <div style="font-size: 13px; color: #64748b; line-height: 1.7; font-weight: 500;">${day.description}</div>
                  </td>
                </tr>
              `,
                )
                .join("")}
            </table>
          </div>

          <!-- Inclusions & Exclusions Grid -->
          <div style="margin-bottom: 50px;">
             <table style="width: 100%; border-collapse: separate; border-spacing: 20px 0;" cellpadding="0" cellspacing="0">
                <tr>
                   <td style="vertical-align: top; width: 50%;">
                      <h4 style="margin: 0 0 15px 0; font-size: 10px; font-weight: 900; color: #0369a1; text-transform: uppercase; letter-spacing: 0.2em;">INCLUDED SERVICES</h4>
                      <div style="font-size: 11px; line-height: 2; color: #0c4a6e; font-weight: 700;">
                         ${selectedTour.whatsIncluded
                           .map(
                             (item) => `
                            <div style="margin-bottom: 8px;"><span style="color: #38bdf8; font-size: 14px; margin-right: 8px;">✓</span> ${item}</div>
                         `,
                           )
                           .join("")}
                      </div>
                   </td>
                   <td style="vertical-align: top; width: 50%; border-left: 1px solid #f1f5f9; padding-left: 20px;">
                      <h4 style="margin: 0 0 15px 0; font-size: 10px; font-weight: 900; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.2em;">NOT INCLUDED</h4>
                      <div style="font-size: 11px; line-height: 2; color: #94a3b8; font-weight: 600; font-style: italic;">
                         <div>• Personal Expenditure</div>
                         <div>• International Airfare</div>
                         <div>• Extra Meals & Liquors</div>
                         <div>• Tips & Driver Gratitude</div>
                         <div>• Travel Insurance Supp.</div>
                      </div>
                   </td>
                </tr>
             </table>
          </div>

          <!-- Important Travel Protocol -->
          <div style="background-color: #0f172a; color: #ffffff; padding: 40px; border-radius: 32px; margin-bottom: 50px; box-shadow: 0 20px 40px rgba(0,0,0,0.1);">
            <h3 style="margin: 0 0 20px 0; font-size: 11px; font-weight: 900; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.25em;">MODERN TRAVEL PROTOCOLS</h3>
            <div style="font-size: 12px; line-height: 1.8; color: #94a3b8;">
               <div style="margin-bottom: 12px;"><strong style="color: #ffffff; text-transform: uppercase; font-size: 10px;">Check-in Window:</strong> Please present this voucher at least 3 hours prior to any scheduled rail/air transit.</div>
               <div style="margin-bottom: 12px;"><strong style="color: #ffffff; text-transform: uppercase; font-size: 10px;">24/7 Global Liaison:</strong> Quote Ref #${booking.bookingRef} for all priority concierge support during your stay.</div>
               <div style="margin-bottom: 0;"><strong style="color: #ffffff; text-transform: uppercase; font-size: 10px;">Digital Security:</strong> This record is immutable and verified via Our Trip's private travel chain.</div>
            </div>
          </div>

          <!-- Professional Footer & Seal -->
          <div style="text-align: center; border-top: 1px solid #f1f5f9; padding-top: 50px;">
            <table style="width: 100%;" cellpadding="0" cellspacing="0">
              <tr>
                <td style="text-align: left; vertical-align: top; width: 60%;">
                    <div style="margin-bottom: 25px;">
                      <table>
                        <tr>
                          <td style="vertical-align: middle;">
                            <div style="font-size: 26px; font-weight: 900; color: #020617; text-transform: uppercase; letter-spacing: -1.5px; line-height: 1;">TRIPGO</div>
                            <div style="font-size: 9px; font-weight: 900; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.25em; line-height: 1; margin-top: 2px;">ASIA</div>
                          </td>
                        </tr>
                      </table>
                    </div>
                   <div style="margin-bottom: 10px; font-size: 10px; color: #94a3b8; font-weight: 600; line-height: 1.5;">
                      OFFICALLY ISSUED & CERTIFIED PASSENGER RECORD<br/>
                      AUTHORIZED UNDER INTERNATIONAL TRAVEL COMPLIANCE TG-2026
                   </div>
                </td>
                <td style="text-align: right; vertical-align: top;">
                   <!-- Signature Placeholder -->
                   <div style="display: inline-block; text-align: center;">
                      <div style="border-bottom: 1px solid #cbd5e1; width: 140px; height: 40px; margin-bottom: 5px; font-family: cursive; font-size: 14px; color: #94a3b8; display: flex; align-items: end; justify-content: center;">
                         e-Signed / TG-882
                      </div>
                      <div style="font-size: 9px; font-weight: 900; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.1em;">Authorized Registrar</div>
                   </div>
                   <!-- Seal -->
                   <div style="margin-top: 25px;">
                      <div style="width: 100px; height: 100px; border: 2px solid rgba(245, 158, 11, 0.3); border-radius: 50%; display: inline-block; position: relative;">
                         <div style="position: absolute; inset: 5px; border: 1px solid rgba(245, 158, 11, 0.2); border-radius: 50%;"></div>
                         <div style="display: flex; flex-direction: column; justify-content: center; height: 100%; transform: rotate(-5deg);">
                            <div style="font-size: 8px; font-weight: 900; color: #f59e0b; text-transform: uppercase; line-height: 1;">OUR TRIP</div>
                            <div style="font-size: 11px; font-weight: 900; color: #f59e0b; text-transform: uppercase; margin: 4px 0; letter-spacing: 0.1em;">VERIFIED</div>
                            <div style="font-size: 8px; font-weight: 900; color: #f59e0b; text-transform: uppercase; line-height: 1;">VOUCHER 2026</div>
                         </div>
                      </div>
                   </div>
                </td>
              </tr>
            </table>
          </div>
        </div>
      </div>
    `;

    const newEmail: SimulatedEmail = {
      id: `mail-${Date.now()}`,
      bookingId: booking.id,
      toEmail: targetEmail,
      subject: `[Our Trip] Re-Dispatched Custom Travel Flyer (${booking.bookingRef})`,
      bodyHtml: emailHtmlFile,
      sentAt: new Date().toISOString(),
      read: false,
      type: "flyer",
      tourCode: booking.tourCode,
    };

    const emails = await readJsonFile<SimulatedEmail[]>(EMAILS_FILE, []);
    emails.push(newEmail);
    console.log(`[Flyer] Attempting to write ${newEmail.id} to emails.json`);
    await writeJsonFile(EMAILS_FILE, emails);
    console.log(
      `[Flyer] Record stored. Ready to send real mail to ${newEmail.toEmail}`,
    );

    const res = await sendRealEmail(
      newEmail.toEmail,
      newEmail.subject,
      newEmail.bodyHtml,
    );
    if (!res.success) {
      console.log(
        `[Email] Could not send via SMTP for booking ${id}: ${res.error}`,
      );
      return NextResponse.json(
        { error: `SMTP mail failed: ${res.error}` },
        { status: 500 },
      );
    } else {
      console.log(
        `[Email] Successfully processed mail dispatch. Simulated: ${res.simulated}`,
      );
    }

    return NextResponse.json(
      {
        success: true,
        email: newEmail,
        emailSent: res.success,
        simulated: res.simulated,
      },
      { status: 201 },
    );
  } catch (err: any) {
    console.error("[Flyer API Error]:", err);
    return NextResponse.json(
      { error: "Failed to dispatch email flyer: " + err.message },
      { status: 500 },
    );
  }
}
