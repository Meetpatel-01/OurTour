"use client";

import React, { useState, useEffect, useMemo } from "react";
import { api } from "../api";

import {
  User,
  Mail,
  Phone,
  Globe,
  Calendar,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Check,
  Loader2,
  CreditCard,
  Users,
  Plane,
  Hotel,
  Clock,
  CheckCircle,
  FileText,
  ChevronDown,
  Info,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { tours } from "../data/tours";
import { Tour, Booking } from "../types";

export default function PassengerDetailPage({
  onBackToExplore,
  setActiveView,
  tour,
  bookingDraft,
}: {
  onBackToExplore?: () => void;
  setActiveView?: (view: string) => void;
  tour?: Tour;
  bookingDraft?: any;
}) {
  // 1. Selector for Tour packages
  const [selectedTour, setSelectedTour] = useState<Tour>(tour || tours[0]);

  // 2. State configuration for Traveler count
  const [adultsCount, setAdultsCount] = useState(
    bookingDraft?.adultsCount || 1,
  );
  const [childrenCount, setChildrenCount] = useState(
    bookingDraft?.childrenCount || 0,
  );
  const [seniorsCount, setSeniorsCount] = useState(
    bookingDraft?.seniorsCount || 0,
  );

  // 3. Dynamic passengers state list
  const totalPax = useMemo(
    () => adultsCount + childrenCount + seniorsCount,
    [adultsCount, childrenCount, seniorsCount],
  );

  // Primary Passenger (Traveler 1 / Contact Person)
  const [primaryFirstName, setPrimaryFirstName] = useState("");
  const [primaryLastName, setPrimaryLastName] = useState("");
  const [primaryEmail, setPrimaryEmail] = useState("");
  const [primaryPhone, setPrimaryPhone] = useState("");
  const [primaryNationality, setPrimaryNationality] = useState("");
  const [primaryPassport, setPrimaryPassport] = useState("");
  const [primaryGender, setPrimaryGender] = useState<
    "Male" | "Female" | "Other"
  >("Male");
  const [primaryAge, setPrimaryAge] = useState(18);
  const [specialRequests, setSpecialRequests] = useState("");

  // Additional passengers details (passenger lists)
  const [paxDetails, setPaxDetails] = useState<
    Array<{
      firstName: string;
      lastName: string;
      passport: string;
      type: string;
    }>
  >([]);

  // Synergize passenger cards list dynamically when counts change
  useEffect(() => {
    const list = [];
    let passengerIdx = 2;

    // Remaining adults
    for (let i = 1; i < adultsCount; i++) {
      list.push({
        firstName: paxDetails[passengerIdx - 2]?.firstName || `Passenger`,
        lastName:
          paxDetails[passengerIdx - 2]?.lastName || `${passengerIdx} (Adult)`,
        passport:
          paxDetails[passengerIdx - 2]?.passport ||
          `P-${Math.floor(100000 + Math.random() * 900000)}`,
        type: "Adult",
      });
      passengerIdx++;
    }

    // Children
    for (let i = 0; i < childrenCount; i++) {
      list.push({
        firstName: paxDetails[passengerIdx - 2]?.firstName || `Child`,
        lastName:
          paxDetails[passengerIdx - 2]?.lastName ||
          `${passengerIdx - adultsCount + 1}`,
        passport:
          paxDetails[passengerIdx - 2]?.passport ||
          "Minor (No Passport Required)",
        type: "Child",
      });
      passengerIdx++;
    }

    // Seniors
    for (let i = 0; i < seniorsCount; i++) {
      list.push({
        firstName: paxDetails[passengerIdx - 2]?.firstName || `Senior`,
        lastName:
          paxDetails[passengerIdx - 2]?.lastName ||
          `${passengerIdx - adultsCount - childrenCount + 1}`,
        passport:
          paxDetails[passengerIdx - 2]?.passport ||
          `SR-${Math.floor(100000 + Math.random() * 900000)}`,
        type: "Senior",
      });
      passengerIdx++;
    }

    setPaxDetails(list);
  }, [adultsCount, childrenCount, seniorsCount]);

  // Pricing values
  const basePrice =
    selectedTour.discountPrice || selectedTour.pricePerPerson || 199.0;
  const childPrice = Math.round(basePrice * 0.75 * 100) / 100;
  const seniorPrice = Math.round(basePrice * 0.85 * 100) / 100;

  const totalCost = useMemo(() => {
    return (
      basePrice * adultsCount +
      childPrice * childrenCount +
      seniorPrice * seniorsCount
    );
  }, [
    basePrice,
    adultsCount,
    childPrice,
    childrenCount,
    seniorPrice,
    seniorsCount,
  ]);

  // Booking references
  const bookingRef = useMemo(
    () =>
      `TGA-${selectedTour.destinationCountry.slice(0, 2).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
    [selectedTour],
  );

  // Loading & state metrics
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorLog, setErrorLog] = useState<string | null>(null);
  const [sentMessageId, setSentMessageId] = useState<string | null>(null);

  const absoluteImage = useMemo(() => {
    if (!selectedTour.mainImage) return "";
    if (selectedTour.mainImage.startsWith("http"))
      return selectedTour.mainImage;
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return `${origin}${selectedTour.mainImage.startsWith("/") ? "" : "/"}${selectedTour.mainImage}`;
  }, [selectedTour]);

  // Dynamic Email template generator
  const generatedEmailHtml = useMemo(() => {
    return `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e1e8ed; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
        <!-- Top banner logo -->
        <div style="background-color: #101c30; padding: 24px 32px; text-align: left; border-bottom: 4px solid #f59e0b;">
          <div style="display: table; width: 100%;">
            <div style="display: table-row;">
              <div style="display: table-cell; vertical-align: middle;">
                <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 900; letter-spacing: -1px; line-height: 1;">TRIPGO <span style="color: #f59e0b;">ASIA</span></h1>
                <p style="color: #64748b; margin: 2px 0 0 0; font-size: 9px; text-transform: uppercase; font-weight: 800; letter-spacing: 2px;"></p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Tour Header Image -->
        <div style="background-color: #111827; position: relative; height: 200px; overflow: hidden;">
          <img src="${absoluteImage}" referrerpolicy="no-referrer" alt="${selectedTour.title}" style="width: 100%; height: 100%; object-fit: cover; display: block;" />
          <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(16, 28, 48, 0.95)); padding: 16px 32px; text-align: left;">
            <p style="text-transform: uppercase; letter-spacing: 0.15em; font-size: 9px; margin: 0 0 2px 0; color: #ff9c00; font-weight: bold; font-family: sans-serif;">Tour Package</p>
            <h2 style="margin: 0; font-size: 18px; font-weight: bold; line-height: 1.2; color: #ffffff; font-family: sans-serif;">${selectedTour.title}</h2>
          </div>
        </div>
        
        <!-- Content Body -->
        <div style="padding: 32px 32px 24px 32px;">
          <p style="font-size: 16px; color: #1e293b; margin: 0 0 8px 0; font-weight: bold;">Dear ${primaryFirstName || "Guest"} ${primaryLastName || "Traveler"},</p>
          <p style="font-size: 14px; color: #475569; margin: 0 0 24px 0; line-height: 1.6;">Thank you for booking your upcoming holiday adventure with Our Trip! Your traveler details have been registered into our international aviation portal and your reservation is **100% secured** in real-time.</p>
          
          <!-- Booking Reference block -->
          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px 24px; margin-bottom: 24px; display: table; width: 100%; box-sizing: border-box;">
            <div style="display: table-row;">
              <div style="display: table-cell; padding-bottom: 8px;">
                <span style="font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: bold; display: block; margin-bottom: 2px;">Booking Status</span>
                <span style="font-size: 13px; color: #10b981; font-weight: bold;">● CONFIRMED SYNCED</span>
              </div>
              <div style="display: table-cell; padding-bottom: 8px; text-align: right;">
                <span style="font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: bold; display: block; margin-bottom: 2px;">Tour Reference ID</span>
                <span style="font-size: 13px; color: #0a439b; font-weight: bold; font-family: monospace;">${bookingRef}</span>
              </div>
            </div>
            <div style="display: table-row;">
              <div style="display: table-cell; padding-top: 8px; border-top: 1px dashed #cbd5e1;">
                <span style="font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: bold; display: block; margin-bottom: 2px;">Tour Package</span>
                <span style="font-size: 13px; color: #1e293b; font-weight: bold;">${selectedTour.title}</span>
              </div>
              <div style="display: table-cell; padding-top: 8px; border-top: 1px dashed #cbd5e1; text-align: right;">
                <span style="font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: bold; display: block; margin-bottom: 2px;">Destination Country</span>
                <span style="font-size: 13px; color: #1e293b; font-weight: bold;">${selectedTour.destinationCountry}</span>
              </div>
            </div>
          </div>
          
          <!-- Travelers Information -->
          <h3 style="font-size: 13px; color: #ff9c00; margin: 0 0 12px 0; text-transform: uppercase; font-weight: bold; letter-spacing: 0.5px; border-bottom: 1px solid #f1f5f9; padding-bottom: 4px;">Passenger Registration Details</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 13px; text-align: left;">
            <thead>
              <tr style="border-bottom: 1.5px solid #e2e8f0; color: #64748b;">
                <th style="padding: 6px 0; font-weight: bold;">Traveler Name</th>
                <th style="padding: 6px 0; font-weight: bold;">Passenger Type</th>
                <th style="padding: 6px 0; text-align: right; font-weight: bold;">Passport ID</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #f1f5f9; color: #1e293b;">
                <td style="padding: 10px 0; font-weight: bold; text-transform: uppercase;">1. ${primaryFirstName || "Guest"} ${primaryLastName || "Contact"}</td>
                <td style="padding: 10px 0; color: #475569;">Adult (Contact)</td>
                <td style="padding: 10px 0; font-family: monospace; font-size: 12px; text-align: right;">${primaryPassport || "Z12849033"}</td>
              </tr>
              ${paxDetails
                .map(
                  (pax, idx) => `
                <tr style="border-bottom: 1px solid #f1f5f9; color: #1e293b;">
                  <td style="padding: 10px 0; font-weight: bold; text-transform: uppercase;">${idx + 2}. ${pax.firstName} ${pax.lastName}</td>
                  <td style="padding: 10px 0; color: #475569;">${pax.type}</td>
                  <td style="padding: 10px 0; font-family: monospace; font-size: 12px; text-align: right;">${pax.passport || "N/A"}</td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
          
          <!-- Transaction details -->
          <h3 style="font-size: 13px; color: #ff9c00; margin: 0 0 12px 0; text-transform: uppercase; font-weight: bold; letter-spacing: 0.5px; border-bottom: 1px solid #f1f5f9; padding-bottom: 4px;">Invoice Summary</h3>
          <div style="background-color: #fafbfd; border: 1px solid #edf2f7; border-radius: 8px; padding: 14px 20px; font-size: 13px; color: #475569; margin-bottom: 24px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
              <span>Adult Ticket(s) (qty: ${adultsCount} x $${basePrice})</span>
              <strong style="color: #1e293b;">$${(basePrice * adultsCount).toFixed(2)}</strong>
            </div>
            ${
              childrenCount > 0
                ? `
              <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                <span>Children Ticket(s) (qty: ${childrenCount} x $${childPrice})</span>
                <strong style="color: #1e293b;">$${(childPrice * childrenCount).toFixed(2)}</strong>
              </div>
            `
                : ""
            }
            ${
              seniorsCount > 0
                ? `
              <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                <span>Senior Ticket(s) (qty: ${seniorsCount} x $${seniorPrice})</span>
                <strong style="color: #1e293b;">$${(seniorPrice * seniorsCount).toFixed(2)}</strong>
              </div>
            `
                : ""
            }
            <div style="border-top: 1px solid #edf2f7; margin-top: 10px; pt: 10px; display: flex; justify-content: space-between; font-size: 14px; font-weight: bold; color: #111827;">
              <span style="color: #0d1e36;">Grand Total Paid</span>
              <span style="color: #ff9c00; font-size: 16px;">$${totalCost.toFixed(2)} USD</span>
            </div>
          </div>
          
          <!-- Special requests -->
          ${
            specialRequests
              ? `
            <div style="background-color: #fffbeb; border: 1px solid #fef3c7; border-radius: 8px; padding: 12px 18px; margin-bottom: 28px; font-size: 12px; color: #92400e;">
              <strong>Special Requests:</strong> ${specialRequests}
            </div>
          `
              : ""
          }
          
          <!-- Next onboarding details steps -->
          <div style="border-top: 1.5px solid #edf2f7; padding-top: 24px; font-size: 12px; color: #64748b; line-height: 1.6;">
            <h4 style="margin: 0 0 8px 0; font-size: 13px; color: #101c30; font-weight: bold;">Essential Travel Guide Checklist</h4>
            <ol style="margin: 0; padding-left: 20px; color: #475569;">
              <li style="margin-bottom: 6px;">Ensure passenger passports are valid for **at least 6 months** from departure dates.</li>
              <li style="margin-bottom: 6px;">No visa fees included. Please check local requirements for state immigration queues.</li>
              <li style="margin-bottom: 6px;">Carry a digital copy of this email ticket inside your mobile device during transit.</li>
            </ol>
          </div>
        </div>
        
        <!-- Email Footer -->
        <div style="background-color: #f1f5f9; padding: 20px 32px; text-align: center; border-top: 1px solid #e2e8f0;">
          <p style="margin: 0; font-size: 11px; color: #94a3b8; font-weight: 500;">This booking confirmation was dispatched using standard **Nodemailer SMTP integration** with real-time Gmail API credentials proxying herojp.com.</p>
          <p style="margin: 6px 0 0 0; font-size: 11px; color: #64748b; font-weight: bold;">© 2026 Our Trip Ltd • Licensed Portal Sandbox</p>
        </div>
      </div>
    `;
  }, [
    selectedTour,
    adultsCount,
    childrenCount,
    seniorsCount,
    primaryFirstName,
    primaryLastName,
    primaryPassport,
    paxDetails,
    totalCost,
    bookingRef,
    specialRequests,
  ]);

  // Dispatch Email Handler hitting /api/send-email
  const handleDispatchEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (!primaryFirstName.trim() || !primaryLastName.trim()) {
      setErrorLog("First Name and Last Name of primary contact are mandatory.");
      return;
    }

    if (!primaryEmail || !primaryEmail.includes("@")) {
      setErrorLog("Please declare a valid correspondent to-email address.");
      return;
    }

    setSubmitting(true);
    setErrorLog(null);
    setSentMessageId(null);

    try {
      const data = await api.sendEmail({
        toEmail: primaryEmail,
        subject: `✅ Our Trip Tour Confirmed! ref: ${bookingRef} - ${selectedTour.destinationCountry}`,
        bodyHtml: generatedEmailHtml,
        bookingId: bookingRef,
        type: "welcome",
        tourCode: selectedTour.code,
      });

      setSentMessageId(data.id || `smtp-${Date.now()}`);
      setSuccess(true);
    } catch (err: any) {
      console.error(err);
      setErrorLog(
        err.message ||
          "An unexpected deviation occurred while processing Nodemailer email dispatch.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Pre-fill fields dynamically for simple testing with unique email
  const handleFillDemo = (mail: string) => {
    setPrimaryEmail(mail);
    setPrimaryFirstName("Arthur");
    setPrimaryLastName("Dent");
    setPrimaryPhone("+44 7911 120456");
    setPrimaryPassport("UK-4242420");
    setPrimaryNationality("United Kingdom");
    setAdultsCount(2);
    setChildrenCount(1);
    setSpecialRequests(
      "Requires tea-making facilities onboard and a copy of the Hitchhiker's Guide.",
    );
  };

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn"
      id="passenger-detail-full-page"
    >
      {/* Top tier navigation header */}
      <div className="border-b border-gray-200/80 pb-5 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-2 flex items-center gap-2">
            Passenger Registration & Email Dispatch{" "}
            <Sparkles className="w-5 h-5 text-amber-500" />
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => {
              setPrimaryFirstName("");
              setPrimaryLastName("");
              setPrimaryEmail("");
              setPrimaryPhone("");
              setPrimaryPassport("");
              setSpecialRequests("");
              setAdultsCount(1);
              setChildrenCount(0);
              setSeniorsCount(0);
              setSuccess(false);
              setErrorLog(null);
            }}
            className="text-xs font-extrabold text-rose-600 bg-white border border-rose-100 hover:bg-rose-50 px-4 py-2 rounded-xl transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer shadow-sm"
            title="Reset All Information"
          >
            <Trash2 className="w-3.5 h-3.5" />{" "}
            <span className="hidden sm:inline">Reset Form</span>
          </button>

          <button
            onClick={() =>
              onBackToExplore ? onBackToExplore() : setActiveView?.("explore")
            }
            className="text-xs font-extrabold text-slate-600 bg-white border border-gray-200 hover:bg-slate-50 px-4 py-2 rounded-xl transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />{" "}
            <span className="hidden sm:inline">Back to Dashboard</span>
          </button>
        </div>
      </div>

      {success && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
        >
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-black text-emerald-900 uppercase tracking-wide">
                SMTP Direct Dispatch Successful! 🛫
              </h3>
              <p className="text-xs text-emerald-700 font-medium mt-1 leading-relaxed">
                The real-time confirmation receipt template has been dispatched
                successfully! A copy of this email is arriving at{" "}
                <strong className="font-extrabold text-[#0a439b] underline">
                  {primaryEmail}
                </strong>{" "}
                via Gmail SMTP service.
              </p>
              {sentMessageId && (
                <p className="text-[10px] font-mono text-emerald-600 mt-2 bg-emerald-100/50 px-2 py-1 rounded-md w-fit">
                  SMTP MessageId Reference ID: {sentMessageId}
                </p>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setSuccess(false)}
              className="text-xs font-black text-slate-700 bg-white border border-gray-200 hover:bg-slate-50 px-3.5 py-1.5 rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              Configure Another Dispatch
            </button>
            <button
              onClick={() => setActiveView?.("mailbox")}
              className="text-xs font-black text-white bg-amber-500 hover:bg-amber-600 px-3.5 py-1.5 rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              Open Simulated Inbox
            </button>
          </div>
        </motion.div>
      )}

      {/* Main double-column working grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Input form details (7-column layout) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Quick Sandbox Tools */}
          <div className="bg-slate-900 border border-slate-950 text-white rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
            <div>
              <p className="text-[10px] font-black tracking-widest text-[#ff9c00] uppercase font-mono">
                Sandbox Demo Fast-track
              </p>
              <h4 className="text-xs font-bold text-slate-300 mt-0.5">
                Quickly preset real recipient information to test Nodemailer
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleFillDemo("developermobile544@gmail.com")}
                className="bg-white/10 hover:bg-white/20 text-white text-[10px] font-black px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-mono border border-white/5"
              >
                Preset User Gmail
              </button>
              <button
                onClick={() => handleFillDemo("pmeet5037@gmail.com")}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-[10px] font-black px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-mono"
              >
                Preset Host Gmail
              </button>
            </div>
          </div>

          <form
            onSubmit={handleDispatchEmail}
            className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-6 shadow-sm"
          >
            {/* Sector A: Excursion select specs */}
            <div>
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest pb-2 border-b border-gray-100 flex items-center gap-1.5 mb-4">
                <Plane className="w-4 h-4 text-amber-500" /> Select Holiday Tour
                Package
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">
                    Target Package
                  </label>
                  <div className="relative">
                    <select
                      value={selectedTour.id}
                      onChange={(e) => {
                        const found = tours.find(
                          (t) => t.id === e.target.value,
                        );
                        if (found) setSelectedTour(found);
                      }}
                      className="w-full text-xs font-bold p-3 border border-gray-200 bg-gray-50 rounded-xl outline-none focus:border-amber-500 appearance-none pr-8 cursor-pointer text-slate-800"
                    >
                      {tours.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({t.destinationCountry})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3.5 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">
                    Travel Starting Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      defaultValue={bookingDraft?.startDate || "2026-06-15"}
                      className="w-full text-xs font-bold p-3 border border-gray-200 bg-gray-50 rounded-xl outline-none focus:border-amber-500 text-slate-800 font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Sector B: Pax counters configurations */}
            <div className="pt-2">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest pb-2 border-b border-gray-100 flex items-center gap-1.5 mb-4">
                <Users className="w-4 h-4 text-amber-500" /> Set Passenger
                Groups Size
              </h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 border border-gray-200 rounded-xl bg-gray-50/50">
                  <span className="block text-[9px] font-black text-slate-400 uppercase">
                    Adults
                  </span>
                  <div className="flex items-center justify-center gap-2.5 mt-2">
                    <button
                      type="button"
                      disabled={adultsCount <= 1}
                      onClick={() => setAdultsCount(adultsCount - 1)}
                      className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold font-mono text-slate-800 w-4">
                      {adultsCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdultsCount(adultsCount + 1)}
                      className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="p-3 border border-gray-200 rounded-xl bg-gray-50/50">
                  <span className="block text-[9px] font-black text-slate-400 uppercase">
                    Children
                  </span>
                  <div className="flex items-center justify-center gap-2.5 mt-2">
                    <button
                      type="button"
                      disabled={childrenCount <= 0}
                      onClick={() =>
                        setChildrenCount((prev: number) => prev - 1)
                      }
                      className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold font-mono text-slate-800 w-4">
                      {childrenCount}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setChildrenCount((prev: number) => prev + 1)
                      }
                      className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="p-3 border border-gray-200 rounded-xl bg-gray-50/50">
                  <span className="block text-[9px] font-black text-slate-400 uppercase">
                    Seniors
                  </span>
                  <div className="flex items-center justify-center gap-2.5 mt-2">
                    <button
                      type="button"
                      disabled={seniorsCount <= 0}
                      onClick={() =>
                        setSeniorsCount((prev: number) => prev - 1)
                      }
                      className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold font-mono text-slate-800 w-4">
                      {seniorsCount}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSeniorsCount((prev: number) => prev + 1)
                      }
                      className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Sector C: Primary contact identity form */}
            <div className="pt-2">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest pb-2 border-b border-gray-100 flex items-center gap-1.5 mb-4">
                <User className="w-4 h-4 text-amber-500" /> Traveler 1: Contact
                Representative
              </h3>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                      First Name Official*
                    </label>
                    <input
                      type="text"
                      required
                      value={primaryFirstName}
                      onChange={(e) => setPrimaryFirstName(e.target.value)}
                      placeholder="e.g. Rachel"
                      className="w-full text-xs font-semibold p-3 border border-gray-200 bg-gray-50 rounded-xl outline-none focus:border-amber-500 text-slate-800 uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                      Last Name Official*
                    </label>
                    <input
                      type="text"
                      required
                      value={primaryLastName}
                      onChange={(e) => setPrimaryLastName(e.target.value)}
                      placeholder="e.g. Green"
                      className="w-full text-xs font-semibold p-3 border border-gray-200 bg-gray-50 rounded-xl outline-none focus:border-amber-500 text-slate-800 uppercase"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                      Correspondent Recipient Email*
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-3.5 text-gray-400">
                        <Mail className="w-4 h-4" />
                      </span>
                      <input
                        type="email"
                        required
                        value={primaryEmail}
                        onChange={(e) => setPrimaryEmail(e.target.value)}
                        placeholder="your-email@gmail.com"
                        className="w-full text-xs font-semibold p-3 pl-9 border border-gray-200 bg-gray-50 rounded-xl outline-none focus:border-amber-500 text-slate-800"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                      Mobile Contact Phone*
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-3.5 text-gray-400">
                        <Phone className="w-4 h-4" />
                      </span>
                      <input
                        type="tel"
                        required
                        value={primaryPhone}
                        onChange={(e) => setPrimaryPhone(e.target.value)}
                        placeholder="+1 202 555 0122"
                        className="w-full text-xs font-semibold p-3 pl-9 border border-gray-200 bg-gray-50 rounded-xl outline-none focus:border-amber-500 text-slate-800 font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                      Nationality Passport State*
                    </label>
                    <input
                      type="text"
                      required
                      value={primaryNationality}
                      onChange={(e) => setPrimaryNationality(e.target.value)}
                      placeholder="e.g. United States"
                      className="w-full text-xs font-semibold p-3 border border-gray-200 bg-gray-50 rounded-xl outline-none focus:border-amber-500 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                      Passport Number*
                    </label>
                    <input
                      type="text"
                      required
                      value={primaryPassport}
                      onChange={(e) => setPrimaryPassport(e.target.value)}
                      placeholder="e.g. Z12849033"
                      className="w-full text-xs font-semibold p-3 border border-gray-200 bg-gray-50 rounded-xl outline-none focus:border-amber-500 text-slate-800 uppercase font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                      Representative Gender
                    </label>
                    <div className="flex gap-2">
                      {["Male", "Female", "Other"].map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setPrimaryGender(g as any)}
                          className={`flex-1 py-2 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                            primaryGender === g
                              ? "bg-amber-100 border-amber-400 text-amber-950 font-black"
                              : "bg-white border-gray-200 text-slate-705 hover:bg-slate-50"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                      Official Age
                    </label>
                    <input
                      type="number"
                      min="13"
                      max="110"
                      value={primaryAge}
                      onChange={(e) =>
                        setPrimaryAge(parseInt(e.target.value) || 25)
                      }
                      className="w-full text-xs font-semibold p-3 border border-gray-200 bg-gray-50 rounded-xl outline-none focus:border-amber-500 text-slate-800 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                    Dietary & Special Requests Notes
                  </label>
                  <textarea
                    rows={2}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Describe any special travel requirements..."
                    className="w-full text-xs font-semibold p-3 border border-gray-200 bg-gray-50 rounded-xl outline-none focus:border-amber-500 text-slate-850"
                  />
                </div>
              </div>
            </div>

            {/* Sector D: Additional passengers forms */}
            {paxDetails.length > 0 && (
              <div className="pt-2 space-y-4">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest pb-2 border-b border-gray-100 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-amber-500" /> Additional
                  Passenger Information
                </h3>

                <div className="space-y-4">
                  {paxDetails.map((pax, index) => (
                    <div
                      key={index}
                      className="p-4 border border-gray-200 rounded-xl bg-slate-50/50 space-y-3 relative group"
                    >
                      <div className="flex justify-between items-center pb-2 border-b border-gray-200/50">
                        <span className="text-[10px] font-black text-slate-900 uppercase tracking-wide">
                          Traveler {index + 2} ({pax.type})
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (pax.type === "Adult")
                              setAdultsCount((prev: number) =>
                                Math.max(1, prev - 1),
                              );
                            else if (pax.type === "Child")
                              setChildrenCount((prev: number) =>
                                Math.max(0, prev - 1),
                              );
                            else if (pax.type === "Senior")
                              setSeniorsCount((prev: number) =>
                                Math.max(0, prev - 1),
                              );
                          }}
                          className="p-1.5 text-gray-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer group-hover:text-rose-400"
                          title={`Remove ${pax.type}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">
                            First Name
                          </label>
                          <input
                            type="text"
                            required
                            value={pax.firstName}
                            onChange={(e) => {
                              const updated = [...paxDetails];
                              updated[index].firstName = e.target.value;
                              setPaxDetails(updated);
                            }}
                            className="w-full text-xs font-semibold p-2 border border-gray-250 bg-white rounded-lg outline-none focus:border-amber-500 uppercase"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">
                            Last Name
                          </label>
                          <input
                            type="text"
                            required
                            value={pax.lastName}
                            onChange={(e) => {
                              const updated = [...paxDetails];
                              updated[index].lastName = e.target.value;
                              setPaxDetails(updated);
                            }}
                            className="w-full text-xs font-semibold p-2 border border-gray-250 bg-white rounded-lg outline-none focus:border-amber-500 uppercase"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">
                            Passport ID / Identity Ref
                          </label>
                          <input
                            type="text"
                            required
                            value={pax.passport}
                            onChange={(e) => {
                              const updated = [...paxDetails];
                              updated[index].passport = e.target.value;
                              setPaxDetails(updated);
                            }}
                            className="w-full text-xs font-semibold p-2 border border-gray-250 bg-white rounded-lg outline-none focus:border-amber-500 uppercase font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {errorLog && (
              <div className="text-xs font-bold text-red-600 bg-red-50 p-4 rounded-xl border border-red-100 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 text-red-500 mt-0.5" />
                <div>
                  <p className="font-extrabold uppercase text-[10px] tracking-wide">
                    Transmission Deviation Detected
                  </p>
                  <p className="font-semibold text-red-700 mt-0.5">
                    {errorLog}
                  </p>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className={`w-full text-white text-xs sm:text-sm uppercase tracking-wider font-extrabold py-3.5 rounded-xl transition-all shadow-md active:scale-[0.99] outline-none flex items-center justify-center gap-2 cursor-pointer ${
                  submitting
                    ? "bg-amber-400"
                    : "bg-amber-500 hover:bg-amber-600 shadow-amber-500/20"
                }`}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-slate-900" />
                    <span>Discharging real SMTP email...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    <span>Complete Booking & Send Real Ticket</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: Interactive live Email Template visualizer preview (5-column layout) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-950 rounded-2xl p-4 shadow-lg text-slate-100 border border-slate-900">
            <div className="flex justify-between items-center mb-1 pb-1 border-b border-slate-800">
              <span className="text-[9px] font-black uppercase text-[#ff9c00] tracking-widest font-mono">
                Dynamic Receipt Template
              </span>
              <span className="text-[9px] font-mono text-slate-500 pl-2">
                Subject: ref: {bookingRef}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              The right container renders the exact HTML markup being sent via
              SMTP to Nodemailer. Change fields on the form to see updates
              instantly!
            </p>
          </div>

          {/* Interactive Document Card frame */}
          <div className="border border-gray-200 p-1 rounded-3xl bg-gray-100 shadow-lg relative">
            <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm text-[#ff9c00] border border-[#ff9c00]/30 font-mono text-[9px] font-black px-2 py-0.5 rounded-md z-20 uppercase">
              Live Preview Frame
            </div>

            {/* Inject safe formatted markup visual mimicking standard inline html styles */}
            <div
              className="bg-white rounded-2xl shadow-inner border border-gray-350 p-1 sm:p-2 select-text text-left max-w-full origin-top scale-[1.0] text-[11px]"
              style={{ minHeight: "650px" }}
              dangerouslySetInnerHTML={{ __html: generatedEmailHtml }}
            />
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 text-center text-slate-400 text-xs shadow-sm shadow-slate-100 font-mono">
            <span className="font-bold text-slate-705 block mb-1">
              EMAIL_PASS Secret Code
            </span>
            <span className="text-amber-600 font-black">
              uuam ctex ifor dpye
            </span>{" "}
            (Active)
          </div>
        </div>
      </div>
    </div>
  );
}
