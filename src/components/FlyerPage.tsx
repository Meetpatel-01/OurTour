import React, { useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Booking } from "../types";
import { api } from "../api";
import {
  Compass,
  Check,
  Calendar,
  Users,
  MapPin,
  Printer,
  Mail,
  Download,
  ArrowRight,
  CornerDownRight,
  ShieldCheck,
  Ticket,
  Copy,
  Sparkles,
} from "lucide-react";

interface FlyerProps {
  booking: Booking;
  setActiveView: (view: string) => void;
}

export default function Flyer({ booking, setActiveView }: FlyerProps) {
  const printAreaRef = useRef<HTMLDivElement>(null);
  const [targetEmail, setTargetEmail] = React.useState(
    booking?.traveler?.email || "pmeet5037@gmail.com",
  );
  const [isSendingEmail, setIsSendingEmail] = React.useState(false);
  const [emailSent, setEmailSent] = React.useState(false);
  const [isCopied, setIsCopied] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSendEmailFlyer = async () => {
    setIsSendingEmail(true);
    setErrorMessage(null);
    try {
      const data = (await api.sendFlyer(booking.id, targetEmail)) as any;
      if (data.simulated) {
        setErrorMessage("emailFlyer send successfully");
        setEmailSent(true);
        setTimeout(() => {
          setErrorMessage(null);
          setEmailSent(false);
        }, 8000);
      } else {
        setEmailSent(true);
        setErrorMessage("emailFlyer send successfully");
        setTimeout(() => {
          setEmailSent(false);
          setErrorMessage(null);
        }, 5000);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to dispatch email flyer.");
    } finally {
      setIsSendingEmail(false);
    }
  };

  const handleCopyHtml = () => {
    if (printAreaRef.current) {
      const htmlContent = printAreaRef.current.outerHTML;
      navigator.clipboard.writeText(htmlContent);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  // Trigger standard, elegant print layout export to PDF
  const handlePrint = () => {
    try {
      if (typeof window !== "undefined") {
        window.print();
      }
    } catch (e) {
      setErrorMessage(
        "Printing failed. Please try opening the app in a new tab for full browser print support.",
      );
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 animate-fadeIn">
      {/* Alert banner confirmation */}
      {errorMessage && errorMessage.includes("SMTP") && (
        <div className="bg-amber-100 border border-amber-200 p-4 rounded-xl mb-6 text-slate-800 text-xs shadow-sm animate-fadeIn">
          <div className="flex gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0" />
            <div className="space-y-2">
              <p className="font-extrabold uppercase tracking-tight text-amber-900 flex items-center gap-2">
                Real Email Delivery Setup Required
              </p>
              <p className="font-medium text-slate-700 leading-normal">
                To send these flyers to real customers, follow these steps:
                <br />
                1. Open the <strong>Secrets</strong> panel in the UI.
                <br />
                2. Add <strong>EMAIL_USER</strong> (your email) and{" "}
                <strong>EMAIL_PASS</strong> (app password).
                <br />
                3. Set <strong>EMAIL_SERVICE</strong> (e.g. "gmail") or{" "}
                <strong>SMTP_HOST</strong>.
              </p>
              <div className="pt-1">
                <button
                  onClick={() => setErrorMessage(null)}
                  className="bg-slate-900 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Got it
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="bg-emerald-500 text-slate-900 px-6 py-5 rounded-2xl shadow-lg shadow-emerald-500/10 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-950/10 rounded-full flex items-center justify-center">
            <Check className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm sm:text-base tracking-tight text-slate-950 uppercase">
              Your Booking is Successfully Secured
            </h3>
            <p className="text-xs text-slate-800 font-semibold">
              Your custom travel flyer is ready below. Verification mode active
              — click "Email Flyer" to dispatch via SMTP or export as PDF.
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveView("mailbox")}
            className="bg-[#1e293b] text-white hover:bg-slate-800 font-bold text-xs py-2 px-4 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Mail className="w-4 h-4 text-amber-500" /> Open Dev Mailbox
          </button>
        </div>
      </div>

      {/* Buttons to print or review */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-6 no-print w-full">
        <div className="flex flex-col">
          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
            Generated Travel Flyer Voucher
          </p>
          {errorMessage && (
            <p
              className={`text-xs font-semibold mt-0.5 ${errorMessage.includes("successfully") ? "text-emerald-500" : "text-rose-500"}`}
            >
              {errorMessage}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {errorMessage && (
            <p
              className={`text-xs font-semibold w-full mb-1 ${errorMessage.includes("successfully") ? "text-emerald-500" : "text-rose-500"}`}
            >
              {errorMessage}
            </p>
          )}
          <button
            onClick={handleCopyHtml}
            className={`font-black text-xs uppercase py-2.5 px-4 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
              isCopied
                ? "bg-blue-50 text-blue-700 border border-blue-200"
                : "bg-white hover:bg-slate-50 text-slate-800 border border-slate-200"
            }`}
          >
            <Copy className="w-4 h-4" />
            {isCopied ? "Copied HTML ✓" : "Copy HTML"}
          </button>

          <div className="flex items-center gap-0">
            <input
              type="email"
              value={targetEmail}
              onChange={(e) => setTargetEmail(e.target.value)}
              className="text-xs border border-r-0 border-slate-200 py-2.5 px-3 rounded-l-xl focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 w-44 sm:w-56"
              placeholder="Send to email..."
            />
            <button
              onClick={handleSendEmailFlyer}
              disabled={isSendingEmail}
              className={`font-black text-xs uppercase py-2.5 px-4 rounded-r-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                emailSent
                  ? "bg-emerald-500 text-white border border-emerald-500 hover:bg-emerald-600"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white border border-indigo-600"
              }`}
            >
              <Mail className="w-4 h-4" />
              {isSendingEmail
                ? "Sending..."
                : emailSent
                  ? "Sent ✓"
                  : "Email Flyer"}
            </button>
          </div>

          <button
            onClick={handlePrint}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase py-2.5 px-4.5 rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-amber-500/10 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-slate-950" /> Export PDF
          </button>
          <button
            onClick={() => setActiveView("explore")}
            className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl transition-all"
          >
            Back home
          </button>
        </div>
      </div>

      {/* Outer PDF styling definitions */}
      <style>{`
        @media print {
          body {
            background-color: white !important;
            color: black !important;
          }
          header, footer, .no-print, .bg-emerald-500 {
            display: none !important;
          }
          .print-container {
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
          }
          .pdf-header {
            background-color: #1e293b !important;
            color: white !important;
          }
          .pdf-tips {
            border: 1px solid #cbd5e1 !important;
            background-color: #f8fafc !important;
          }
        }
      `}</style>

      {/* Main printable envelope container */}
      <div
        ref={printAreaRef}
        className="print-container bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-2xl relative"
        id="printable-flyer"
      >
        {/* PDF visual header with full-bleed premium cover */}
        <div className="pdf-header bg-slate-950 text-white p-8 relative overflow-hidden min-h-70 flex flex-col justify-between">
          {/* Cover image backdrop with premium overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src={booking.mainImage}
              alt={booking.tourTitle}
              className="w-full h-full object-cover object-center brightness-40 scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
            {/* Subtle diagonal pattern overlay */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  "linear-gradient(45deg, #fff 25%, transparent 25%, transparent 75%, #fff 75%, #fff), linear-gradient(45deg, #fff 25%, transparent 25%, transparent 75%, #fff 75%, #fff)",
                backgroundSize: "40px 40px",
                backgroundPosition: "0 0, 20px 20px",
              }}
            ></div>
          </div>

          {/* Top navigation row of flight pass */}
          <div className="relative z-10 flex flex-wrap justify-between items-start gap-4 w-full">
            <div className="flex items-center group">
              <div>
                <div className="flex flex-col -space-y-1">
                  <span className="text-xl font-black tracking-tighter text-white uppercase leading-none">
                    OUR
                  </span>
                  <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em] leading-none pl-0.5">
                    TRIP
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="bg-amber-500/10 text-amber-500 text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border border-amber-500/20">
                    CERTIFIED TRAVEL OPERATOR
                  </span>
                </div>
              </div>
            </div>

            <div className="text-right space-y-2">
              <div className="bg-white/5 backdrop-blur-md rounded-xl p-3 border border-white/10">
                <p className="text-[8px] text-amber-400 font-black uppercase tracking-widest leading-none mb-1.5">
                  Electronic Voucher
                </p>
                <div className="flex items-center gap-2 justify-end">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]"></span>
                  <span className="text-[11px] text-white font-black uppercase tracking-wider">
                    OFFICIAL TRAVEL RECORD
                  </span>
                </div>
              </div>
              <p className="text-[8px] text-slate-400 text-right font-bold uppercase">
                Issued by: OUR TRIP DIGITAL CONCIERGE
              </p>
            </div>
          </div>

          {/* Center piece: Certificate Style Title */}
          <div className="relative z-10 text-center py-4">
            <div className="inline-block px-4 py-1.5 bg-amber-500/20 backdrop-blur-sm border border-amber-500/30 rounded-full mb-3">
              <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em]">
                TRAVEL VOUCHER & ITINERARY
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white uppercase leading-tight drop-shadow-lg">
              {booking.tourTitle}
            </h2>
          </div>

          {/* Bottom metadata row */}
          <div className="relative z-10 flex flex-col sm:flex-row justify-between items-end gap-4 border-t border-white/10 mt-2 pt-5">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-[9px] text-amber-500 font-black uppercase tracking-widest leading-none mb-1">
                  Departure Window
                </p>
                <p className="text-sm text-white font-black uppercase tracking-tight flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-500" />{" "}
                  {booking.startDate}
                </p>
              </div>
              <div className="w-px h-8 bg-white/10"></div>
              <div>
                <p className="text-[9px] text-amber-500 font-black uppercase tracking-widest leading-none mb-1">
                  Return Arrival
                </p>
                <p className="text-sm text-white font-black uppercase tracking-tight flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-500" />{" "}
                  {booking.endDate}
                </p>
              </div>
            </div>

            <div className="sm:text-right font-mono self-end bg-black/40 backdrop-blur-sm px-4 py-2.5 rounded-xl border border-white/5">
              <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">
                Confirmation ID
              </p>
              <p className="text-xl text-white font-black tracking-widest leading-none">
                {booking.bookingRef}
              </p>
            </div>
          </div>
        </div>

        {/* Content sheet body */}
        <div className="p-8 sm:p-10 space-y-10 relative">
          {/* Subtle Document Watermark */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.02] flex items-center justify-center overflow-hidden rotate-[-25deg]">
            <div className="text-[140px] font-black text-slate-900 uppercase tracking-tighter select-none whitespace-nowrap">
              OUR TRIP OFFICIAL • OUR TRIP OFFICIAL
            </div>
          </div>

          {/* AI Personalized Journey Invitation Card */}
          <div className="relative rounded-2xl bg-amber-50/40 border border-amber-200 p-7 overflow-hidden">
            <div className="flex flex-col sm:flex-row gap-6 relative z-10">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-amber-100 flex items-center justify-center shrink-0">
                <div className="text-center">
                  <p className="text-[10px] font-black text-amber-500 leading-none">
                    {booking.durationDays || "?"}
                  </p>
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">
                    DAYS
                  </p>
                </div>
              </div>
              <div>
                <h4 className="text-[10px] uppercase font-black tracking-widest text-amber-600 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> CURATED
                  JOURNEY MANIFESTO
                </h4>
                <p className="text-slate-850 text-xs sm:text-sm leading-relaxed italic font-medium pr-8">
                  "
                  {booking.aiFlyerDescription ||
                    "Welcome to your tailored holiday. Prepare for amazing experiences, curated hotels, private SUV access, and breathtaking guided pathways."}
                  "
                </p>
              </div>
            </div>
          </div>

          {/* Ticket notch and realistic dashed divider */}
          <div className="relative my-4">
            <div className="absolute -left-13.25 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#fafcfd] border-r border-slate-200/50 z-30 no-print"></div>
            <div className="absolute -right-13.25 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#fafcfd] border-l border-slate-200/50 z-30 no-print"></div>
            <div className="border-t-2 border-dashed border-slate-200/60 w-full relative">
              <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-[9px] font-black tracking-widest text-slate-400 uppercase">
                AUTHENTICATED TRAVEL VOUCHER
              </span>
            </div>
          </div>

          {/* Tour metadata horizontal specs list */}
          <div
            className="grid grid-cols-2 md:grid-cols-5 gap-4 pb-2 text-xs font-semibold"
            id="flyer-specs"
          >
            <div className="bg-slate-50/50 p-4 rounded-xl flex flex-col gap-1 border border-slate-100">
              <span className="text-gray-400 font-bold uppercase tracking-wider text-[8px] flex items-center gap-1">
                <Ticket className="w-3 h-3 text-amber-500" /> Code
              </span>
              <span className="text-slate-900 font-extrabold text-[10px]">
                {booking.tourCode}
              </span>
            </div>
            <div className="bg-slate-50/50 p-4 rounded-xl flex flex-col gap-1 border border-slate-100">
              <span className="text-gray-400 font-bold uppercase tracking-wider text-[8px] flex items-center gap-1">
                <Calendar className="w-3 h-3 text-amber-500" /> Duration
              </span>
              <span className="text-slate-900 font-extrabold text-[10px]">
                {booking.durationDays}D /{" "}
                {Math.max(0, (booking.durationDays || 1) - 1)}N
              </span>
            </div>
            <div className="bg-slate-50/50 p-4 rounded-xl flex flex-col gap-1 border border-slate-100">
              <span className="text-gray-400 font-bold uppercase tracking-wider text-[8px] flex items-center gap-1">
                <Users className="w-3 h-3 text-amber-500" /> Party
              </span>
              <span className="text-slate-900 font-extrabold text-[10px]">
                {booking.adultsCount + booking.childrenCount} Pax
              </span>
            </div>
            <div className="bg-slate-50/50 p-4 rounded-xl flex flex-col gap-1 border border-slate-100">
              <span className="text-gray-400 font-bold uppercase tracking-wider text-[8px] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-amber-500" /> Class
              </span>
              <span className="text-slate-900 font-extrabold text-[10px] truncate">
                {booking.roomType.split(" ")[0]}
              </span>
            </div>
            <div className="bg-slate-50/50 p-4 rounded-xl flex flex-col gap-1 border border-slate-100">
              <span className="text-gray-400 font-bold uppercase tracking-wider text-[8px] flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-500" /> Status
              </span>
              <span className="text-emerald-700 font-extrabold text-[10px]">
                Confirmed
              </span>
            </div>
          </div>

          {/* New: Detailed Itinerary Section */}
          {booking.itinerary && booking.itinerary.length > 0 && (
            <div className="space-y-6 pt-4 border-t border-slate-100">
              <h4 className="text-[10px] uppercase tracking-widest text-[#1e293b] font-black flex items-center gap-2">
                <span>COMPLETE JOURNEY SCHEDULE</span>
                <span className="h-px bg-slate-100 grow"></span>
              </h4>
              <div className="space-y-6">
                {booking.itinerary.map((day) => (
                  <div key={day.day} className="flex gap-4">
                    <div className="flex flex-col items-center gap-1 min-w-10">
                      <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 font-black text-xs">
                        D{day.day}
                      </div>
                      <div className="w-0.5 grow bg-slate-100/60 rounded-full"></div>
                    </div>
                    <div className="pb-2">
                      <p className="text-sm font-black text-slate-900 uppercase tracking-tight mb-1">
                        {day.title}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium">
                        {day.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* New: Whats Included Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl">
              <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-black flex items-center gap-2 mb-4">
                <span>NOT INCLUDED / EXCLUSIONS</span>
              </h4>
              <div className="grid grid-cols-1 gap-y-2 text-[10px] font-bold text-slate-500 italic">
                <p>• Personal Expenditure (Shopping, Laundry)</p>
                <p>• International Airfare (Unless specified)</p>
                <p>• Any Meals not listed in itinerary day-plans</p>
                <p>• Travel Insurance Supplements</p>
                <p>• Tips for drivers and local guides</p>
              </div>
            </div>
          </div>

          {/* New: Tour Geography & Detailed Specs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            <div className="space-y-4">
              <h4 className="text-[10px] uppercase tracking-widest text-[#1e293b] font-black flex items-center gap-2">
                <span>DESTINATION GEOGRAPHY</span>
                <span className="h-px bg-slate-100 grow"></span>
              </h4>
              <div className="bg-slate-50/50 rounded-2xl p-5 border border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-indigo-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest leading-none mb-1">
                      Primary Country
                    </p>
                    <p className="text-sm font-black text-slate-900 uppercase tracking-tight">
                      {booking.destinationCountry || "Asia Territory"}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                    Major Cities & Landmarks Covered
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {booking.citiesCovered?.map((city, idx) => (
                      <span
                        key={idx}
                        className="bg-white border border-slate-100 px-3 py-1.5 rounded-lg text-[10px] font-extrabold text-slate-700 shadow-sm flex items-center gap-1.5"
                      >
                        <span className="w-1 h-1 bg-amber-500 rounded-full"></span>
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] uppercase tracking-widest text-[#1e293b] font-black flex items-center gap-2">
                <span>SERVICE HIGHLIGHTS</span>
                <span className="h-px bg-slate-100 grow"></span>
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-emerald-50/40 border border-emerald-100 p-4 rounded-xl">
                  <p className="text-[8px] font-black text-emerald-600 uppercase tracking-widest mb-1">
                    Accommodation
                  </p>
                  <p className="text-[11px] font-bold text-emerald-900 leading-tight">
                    Boutique Stays & Premium Resorts
                  </p>
                </div>
                <div className="bg-blue-50/40 border border-blue-100 p-4 rounded-xl">
                  <p className="text-[8px] font-black text-blue-600 uppercase tracking-widest mb-1">
                    Transport
                  </p>
                  <p className="text-[11px] font-bold text-blue-900 leading-tight">
                    Private SUV & Bullet Train Access
                  </p>
                </div>
                <div className="bg-amber-50/40 border border-amber-100 p-4 rounded-xl">
                  <p className="text-[8px] font-black text-amber-600 uppercase tracking-widest mb-1">
                    Experience
                  </p>
                  <p className="text-[11px] font-bold text-amber-900 leading-tight">
                    {booking.guideRequired
                      ? "Pro Private Guide Included"
                      : "Self-Guided Exploration"}
                  </p>
                </div>
                <div className="bg-slate-50/40 border border-slate-100 p-4 rounded-xl">
                  <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">
                    Support
                  </p>
                  <p className="text-[11px] font-bold text-slate-900 leading-tight">
                    24/7 Global Concierge Link
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Traveler Details & Financials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2 pb-4 border-b border-slate-100">
            {/* Passenger Manifest */}
            <div className="md:col-span-1 space-y-4">
              <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-black flex items-center gap-2">
                <span>PASSENGER MANIFEST</span>
                <span className="h-px bg-slate-100 grow"></span>
              </h4>

              <div className="bg-slate-50/30 p-5 rounded-2xl border border-slate-100 space-y-4">
                <div>
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    Lead Traveler
                  </p>
                  <p className="text-sm font-black text-slate-900 uppercase tracking-tight">
                    {booking.traveler.lastName}, {booking.traveler.firstName}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">
                      Contact Phone
                    </p>
                    <p className="text-[10px] font-bold text-slate-800">
                      {booking.traveler.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">
                      Passport
                    </p>
                    <p className="text-[10px] font-mono font-bold text-slate-800">
                      {booking.traveler.passportNumber || "N/A"}
                    </p>
                  </div>
                </div>
                {booking.specialRequests && (
                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-[8px] font-black text-rose-500 uppercase tracking-widest mb-1">
                      Special Requirements
                    </p>
                    <p className="text-[10px] font-bold text-rose-700 leading-tight">
                      {booking.specialRequests}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Financial Ledger (Modern Invoice Style) */}
            <div className="md:col-span-2 space-y-4">
              <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-black flex items-center gap-2">
                <span>OFFICIAL TAX INVOICE & LEDGER</span>
                <span className="h-px bg-slate-100 grow"></span>
              </h4>

              <div className="bg-white border-2 border-slate-900 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-[10px]">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-900 text-slate-400 font-black uppercase tracking-widest text-[8px]">
                      <th className="px-5 py-4 text-left">
                        Line Item Description
                      </th>
                      <th className="px-5 py-4 text-center">Qty / Pax</th>
                      <th className="px-5 py-4 text-right">Unit Price</th>
                      <th className="px-5 py-4 text-right">Gross Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-slate-900 font-black uppercase tracking-tight">
                            {booking.tourTitle}
                          </span>
                          <span className="text-[8px] text-slate-400 font-black uppercase tracking-widest leading-none">
                            Ref: {booking.tourCode} • {booking.durationDays}{" "}
                            Days /{" "}
                            {Math.max(0, (booking.durationDays || 1) - 1)}{" "}
                            Nights • {booking.roomType}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-center font-bold">
                        {booking.adultsCount + booking.childrenCount} travelers
                      </td>
                      <td className="px-5 py-4 text-right font-mono font-bold">
                        ${booking.pricePerPerson.toLocaleString()}
                      </td>
                      <td className="px-5 py-4 text-right font-mono font-black text-slate-900">
                        $
                        {(
                          (booking.adultsCount + booking.childrenCount) *
                          booking.pricePerPerson
                        ).toLocaleString()}
                      </td>
                    </tr>

                    {booking.guideRequired && (
                      <tr className="bg-amber-50/20 text-amber-900">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 font-black uppercase tracking-wider text-[9px]">
                            <Users className="w-3.5 h-3.5 text-amber-500" />{" "}
                            Private Pro Specialist / Guide
                          </div>
                        </td>
                        <td className="px-5 py-4 text-center font-bold">
                          1 Service
                        </td>
                        <td className="px-5 py-4 text-right font-mono font-bold">
                          ${(booking.guideCost || 0).toLocaleString()}
                        </td>
                        <td className="px-5 py-4 text-right font-mono font-black">
                          ${(booking.guideCost || 0).toLocaleString()}
                        </td>
                      </tr>
                    )}

                    <tr>
                      <td className="px-5 py-4 uppercase text-slate-400 text-[8px] font-black tracking-widest">
                        Global Concierge & Network Fee
                      </td>
                      <td className="px-5 py-4 text-center font-bold">
                        Included
                      </td>
                      <td className="px-5 py-4 text-right font-mono font-bold">
                        $0.00
                      </td>
                      <td className="px-5 py-4 text-right font-mono font-black">
                        $0.00
                      </td>
                    </tr>

                    <tr className="bg-slate-50/50">
                      <td className="px-5 py-4 uppercase text-slate-500 text-[8px] font-black tracking-widest">
                        Integrated Tourism Tax / GST / VAT
                      </td>
                      <td className="px-5 py-4 text-center font-bold">0.00%</td>
                      <td className="px-5 py-4 text-right font-mono font-bold">
                        $0.00
                      </td>
                      <td className="px-5 py-4 text-right font-mono font-black">
                        $0.00
                      </td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr className="bg-slate-50 border-t border-slate-200">
                      <td
                        colSpan={3}
                        className="px-5 py-5 text-right font-black uppercase text-[10px] text-slate-500 tracking-widest"
                      >
                        Total Net Invoiced Amount (USD)
                      </td>
                      <td className="px-5 py-5 text-right bg-slate-100/50">
                        <div className="relative inline-block px-1">
                          <span className="text-xl font-black font-mono tracking-tighter text-slate-900">
                            ${booking.totalCost.toLocaleString()}
                          </span>
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[7px] font-black text-emerald-600 bg-white border border-emerald-200 px-2 py-0.5 rounded shadow-sm -rotate-3 whitespace-nowrap">
                            PAID IN FULL ✓
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <p className="text-[7px] text-slate-400 font-bold uppercase tracking-widest text-center px-4 italic leading-relaxed">
                * All amounts are in USD. This is an official tax invoice
                generated by TripGo Global Systems. Digital copies serve as
                valid boardpass records for accommodation and transport partners
                across the Asia Network.
              </p>
            </div>
          </div>

          {/* New: Protection & Cancellation Policy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <ShieldCheck className="w-16 h-16 text-emerald-400" />
              </div>
              <h4 className="text-[10px] uppercase tracking-widest text-emerald-400 font-black mb-4">
                COMPREHENSIVE TRAVEL PROTECTION
              </h4>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-[10px] font-bold">
                  <span className="text-emerald-400">●</span> Medical Emergency
                  Up to $100k
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold">
                  <span className="text-emerald-400">●</span> Baggage & Asset
                  Theft Protection
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold">
                  <span className="text-emerald-400">●</span> 24/7 Global Rescue
                  Coordination
                </div>
              </div>
            </div>

            <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-6 relative overflow-hidden">
              <h4 className="text-[10px] uppercase tracking-widest text-rose-600 font-black mb-4">
                CANCELLATION & REORDER POLICY
              </h4>
              <div className="space-y-2 text-[10px] font-semibold text-rose-900 leading-tight">
                <p>• 100% Refund if cancelled 30 days before departure.</p>
                <p>• 50% Refund for 7-29 day prior notice.</p>
                <p>• No refund within 72 hours of coastal departure.</p>
                <p className="pt-2 text-[8px] text-rose-500 font-black uppercase tracking-widest italic">
                  Note: All credits are non-transferable.
                </p>
              </div>
            </div>
          </div>

          {/* Personalized Travel Advice Desk */}
          <div className="pdf-tips bg-slate-50/50 border border-slate-100 p-6 rounded-2xl">
            <h4 className="text-[10px] uppercase font-black tracking-widest text-[#1e293b] mb-4 flex items-center gap-1.5 border-b border-slate-200/50 pb-2.5">
              <CornerDownRight className="w-4 h-4 text-amber-500 shrink-0" />{" "}
              LOCAL TRAVELER INTELLIGENCE BOARD
            </h4>
            <div className="text-slate-700 text-xs leading-relaxed space-y-3 font-semibold">
              {booking.aiTravelerTips ? (
                <div className="white-space-pre-line text-xs font-semibold text-slate-700 leading-normal">
                  {booking.aiTravelerTips.split("\n").map((tip, index) => {
                    if (!tip.trim()) return null;
                    return (
                      <p key={index} className="flex items-start gap-2 py-0.5">
                        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mt-1.5"></span>
                        <span className="text-[11px] font-bold text-slate-800">
                          {tip.replace(/^-\s*|^\*\s*|^[0-9]+\.\s*/, "")}
                        </span>
                      </p>
                    );
                  })}
                </div>
              ) : (
                <>
                  <p className="flex items-start gap-2 py-0.5">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mt-1.5"></span>
                    <span className="text-[11px] font-bold text-slate-800">
                      Pack elegant lightweight linen clothing designed for the
                      local coastal weather conditions.
                    </span>
                  </p>
                  <p className="flex items-start gap-2 py-0.5">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mt-1.5"></span>
                    <span className="text-[11px] font-bold text-slate-800">
                      Consume filtered/bottled spring water exclusively and
                      maintain strong daytime electrolyte levels.
                    </span>
                  </p>
                  <p className="flex items-start gap-2 py-0.5">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mt-1.5"></span>
                    <span className="text-[11px] font-bold text-slate-800">
                      Secure currency conversions directly inside primary
                      terminal kiosks before final departures.
                    </span>
                  </p>
                </>
              )}
            </div>
          </div>

          {/* New: Important Travel Notices & Support */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" /> Essential
                Travel Protocol
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[10px] font-bold text-slate-600 leading-tight">
                <div className="space-y-1">
                  <p className="text-slate-900 uppercase text-[8px]">
                    Arrival Check-in
                  </p>
                  <p>
                    Please present this digital voucher at the airport counter 3
                    hours prior to departure.
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-900 uppercase text-[8px]">
                    Visa Requirements
                  </p>
                  <p>
                    Traveler is responsible for holding a valid visa for all
                    destination countries listed.
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-900 uppercase text-[8px]">
                    Insurance Status
                  </p>
                  <p>
                    Package includes standard TripGo protection. Medical
                    supplements are recommended.
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-900 uppercase text-[8px]">
                    Support ID
                  </p>
                  <p>
                    Quote REF {booking.bookingRef} for all priority support
                    requests during transit.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-950 text-white rounded-2xl p-6 flex flex-col justify-center items-center text-center space-y-3 shadow-xl">
              <div>
                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400">
                  24/7 Global Liaison
                </p>
                <p className="text-sm font-black uppercase tracking-tight">
                  TripGo Concierge
                </p>
              </div>
              <p className="text-[9px] text-slate-500 font-bold">
                concierge@tripgo-asia.com
              </p>
              <div className="pt-2">
                <span className="text-[9px] font-black text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest">
                  Always Active
                </span>
              </div>
            </div>
          </div>

          {/* Authorized global airline compliance badge & disclaimer */}
          <div className="space-y-6 pt-4 border-t border-slate-100 relative">
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
              <div className="space-y-3 max-w-sm">
                <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-extrabold uppercase tracking-wide">
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  <span>International Air Travel Compliance Verified</span>
                </div>
                <p className="text-[9px] text-slate-400 leading-relaxed font-medium">
                  This voucher is electronically generated and represents a
                  binding commitment for the services itemized above. Standard
                  carrier terms and local destination laws apply. For real-time
                  updates, please refer to the booking reference number in the
                  TripGo global portal.
                </p>
              </div>

              {/* Signature and Seal Row */}
              <div className="flex items-end gap-12 w-full md:w-auto">
                <div className="text-center space-y-1">
                  <div className="w-32 border-b border-slate-300 h-10 flex items-end justify-center px-4">
                    <span className="text-[10px] font-mono text-slate-400 italic mb-1">
                      e-Signed / TG-882
                    </span>
                  </div>
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">
                    Authorized Registrar
                  </p>
                </div>

                <div className="relative">
                  <div className="w-20 h-20 border-2 border-amber-500/30 rounded-full flex items-center justify-center rotate-12 relative">
                    <div className="absolute inset-0 border-[1.5px] border-amber-500/20 rounded-full scale-90"></div>
                    <div className="text-center">
                      <p className="text-[7px] font-black text-amber-600/80 uppercase tracking-tighter leading-none">
                        OUR TRIP
                      </p>
                      <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest leading-none my-0.5">
                        VERIFIED
                      </p>
                      <p className="text-[7px] font-black text-amber-600/80 uppercase tracking-tighter leading-none">
                        VOUCHER 2026
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
