import React, { useState, useMemo } from "react";
import { Tour } from "../types";
import { api } from "../api";

import {
  Calendar,
  MapPin,
  Users,
  Mail,
  Phone,
  ShieldCheck,
  Loader2,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
  Check,
  ChevronDown,
  Trash2,
  Clock,
  Sparkles,
  HelpCircle,
  Award,
  ArrowLeft,
  Briefcase,
  Plane,
} from "lucide-react";

interface BookingFormProps {
  tour: Tour;
  bookingDraft: {
    adultsCount: number;
    childrenCount: number;
    startDate: string;
    roomType: "Twin sharing" | "Double" | "Single supplement";
    guideRequired: boolean;
    totalCost: number;
  };
  setActiveView: (view: string) => void;
  onBookingSuccess: (bookingResult: any) => void;
}

export default function BookingForm({
  tour,
  bookingDraft,
  setActiveView,
  onBookingSuccess,
}: BookingFormProps) {
  // Booking Active Pane state: 'availability' is Option/Guest selectivity (matches screenshot), 'details' collects traveler identities
  const [activePane, setActivePane] = useState<"availability" | "details">(
    "availability",
  );

  // Input states synchronized with previous drafts
  const [localStartDate, setLocalStartDate] = useState(
    bookingDraft.startDate ||
      new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
  );
  const [selectedOptionId, setSelectedOptionId] = useState<string>("opt-1");

  // Passenger counts matching precise screenshot lists (Adult, Child, Senior)
  const [adultsCount, setAdultsCount] = useState<number>(
    bookingDraft.adultsCount || 1,
  );
  const [childrenCount, setChildrenCount] = useState<number>(
    bookingDraft.childrenCount || 0,
  );
  const [seniorsCount, setSeniorsCount] = useState<number>(0);

  // Traveler Registration details variables
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [nationality, setNationality] = useState("");
  const [passportNumber, setPassportNumber] = useState("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");
  const [age, setAge] = useState(25);
  const [specialRequests, setSpecialRequests] = useState("");

  // Dropdown states
  const [showPriceBreakdown, setShowPriceBreakdown] = useState(true);
  const [showCalendar, setShowCalendar] = useState(false);
  const [calMonth, setCalMonth] = useState(new Date(localStartDate).getMonth());
  const [calYear, setCalYear] = useState(2026);
  const [addedToCart, setAddedToCart] = useState(false);

  // Loading & Result States
  const [submitting, setSubmitting] = useState(false);
  const [loadingStep, setLoadingStep] = useState("");
  const [bookingResult, setBookingResult] = useState<any>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const price = tour.discountPrice || tour.pricePerPerson || 19.17;

  // Let's formulate three options proportional to base tour prices matching screenshot layout ratios perfectly!
  const optionsList = useMemo(() => {
    return [
      {
        id: "opt-1",
        title: "Quack Express Pass",
        price: price,
        details:
          "Includes fast-track queue skip admitting 1 person to Sunway Lagoon Theme Park rides with zero queue wait. Perfect for thrill seekers.",
      },
      {
        id: "opt-2",
        title: "Standard Admission Theme Park - Local",
        price: Math.round(price * 2.267 * 100) / 100,
        details:
          "Valid identity check entry admissions ticket. Exclusively for native residents and national state ID holders.",
      },
      {
        id: "opt-3",
        title: "Standard Admission Theme Park - Tourist",
        price: Math.round(price * 2.734 * 100) / 100,
        details:
          "All-access international tourist pass with direct terminal multi-entry eligibility. Standard transfers included.",
      },
    ];
  }, [price]);

  // Selected Option Information helpers
  const selectedOption = useMemo(() => {
    return optionsList.find((o) => o.id === selectedOptionId) || optionsList[0];
  }, [optionsList, selectedOptionId]);

  const selectedOptionName = selectedOption.title;
  const optionPrice = selectedOption.price;

  // Unit costs calculations
  const adultUnitPrice = optionPrice;
  const childUnitPrice = Math.round(optionPrice * 0.75 * 100) / 100; // 25% kids concession
  const seniorUnitPrice = Math.round(optionPrice * 0.85 * 100) / 100; // 15% seniors discount

  const adultsTotal = Math.round(adultUnitPrice * adultsCount * 100) / 100;
  const childrenTotal = Math.round(childUnitPrice * childrenCount * 100) / 100;
  const seniorsTotal = Math.round(seniorUnitPrice * seniorsCount * 100) / 100;

  const totalCost = useMemo(() => {
    const sum = adultsTotal + childrenTotal + seniorsTotal;
    return Math.round(sum * 100) / 100;
  }, [adultsTotal, childrenTotal, seniorsTotal]);

  // Date range list around selected travel date (7 elements range)
  const dateTabs = useMemo(() => {
    const current = new Date(localStartDate || "2026-06-11");
    if (isNaN(current.getTime())) return [];

    const tabs = [];
    // Generate 7 consecutive days starting -3 days from current up to +3 days
    for (let i = -3; i <= 3; i++) {
      const d = new Date(current);
      d.setDate(current.getDate() + i);

      const dayName = d
        .toLocaleDateString("en-US", { weekday: "short" })
        .toUpperCase();
      const dayNum = String(d.getDate()).padStart(2, "0");
      const monthName = d.toLocaleDateString("en-US", { month: "short" });
      const formatted = d.toISOString().split("T")[0];

      tabs.push({
        dayName,
        dayNum,
        monthName,
        formatted,
      });
    }
    return tabs;
  }, [localStartDate]);

  // Calendar dates picker helpers
  const calendarGrid = useMemo(() => {
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const firstDayOfWeek = new Date(calYear, calMonth, 1).getDay();
    const cells = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(d);
    }
    return cells;
  }, [calMonth, calYear]);

  // Format Helper date string
  const formattedLocalStartDate = useMemo(() => {
    if (!localStartDate) return "Select date";
    const d = new Date(localStartDate);
    if (isNaN(d.getTime())) return "Select date";
    return d.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }, [localStartDate]);

  const executeBooking = async () => {
    setSubmitting(true);
    setLoadingStep("Finalizing your booking details...");

    try {
      console.log("Submitting payload with tour ID:", tour.id);
      const payload = {
        tourId: tour.id,
        tourSnapshot: tour,
        startDate: localStartDate,
        adultsCount: adultsCount + seniorsCount, // Merge seniors into adults for baseline schema counts
        childrenCount: childrenCount,
        roomType: "Twin sharing" as const,
        guideRequired: false,
        specialRequests:
          specialRequests ||
          `[Target Package Style: ${selectedOptionName}] (Grand Total: $${totalCost})`,
        traveler: {
          firstName,
          lastName,
          email,
          phone,
          nationality,
          passportNumber: passportNumber || "A-NOGUARDS",
          gender,
          age,
        },
      };

      const result = await api.createBooking(payload);
      setBookingResult(result);
      setTimeout(() => {
        onBookingSuccess(result);
      }, 300);
    } catch (err: any) {
      setFormError("Submission Error: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Submit Handler executing server registration
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !nationality.trim()
    ) {
      setFormError(
        "Please fill in all mandatory primary registered identity details.",
      );
      return;
    }
    await executeBooking();
  };

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn"
      id="premium-booking-flow-container"
    >
      {/* Main Title desk */}
      <div className="border-b border-gray-100 pb-4 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-850 tracking-tight leading-tight">
            {tour.title}
          </h2>
        </div>
        <button
          onClick={() => setActiveView("tour-detail")}
          className="text-xs text-gray-500 hover:text-amber-600 font-black flex items-center gap-1.5 transition-colors bg-white px-3 py-2 rounded-xl border border-gray-200/70"
        >
          ← Back to Details Page
        </button>
      </div>

      {/* Grid structure: LEFT options pane, RIGHT Sticky invoice checkout summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT interactive workspace: Options Selector OR Registration Form based on activePane */}
        <div
          className={`${bookingResult ? "lg:col-span-12" : "lg:col-span-8"} space-y-6`}
        >
          {bookingResult ? (
            <div className="bg-white p-12 rounded-3xl border border-gray-150 text-center flex flex-col items-center justify-center min-h-115 shadow-sm animate-fadeIn">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <Check className="w-10 h-10 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-850 mb-2">
                Booking Success!
              </h3>
              <p className="text-sm text-gray-500 font-medium max-w-md mx-auto mb-8">
                Your reservation for{" "}
                <strong className="text-slate-800">{tour.title}</strong> has
                been successfully confirmed. A confirmation email has been
                dispatched to{" "}
                <strong className="text-amber-600">{email}</strong>.
              </p>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 w-full max-w-sm mb-8 text-left space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-gray-400 uppercase tracking-widest">
                    Booking Ref
                  </span>
                  <span className="font-black text-slate-800 font-mono">
                    {bookingResult.booking.bookingRef}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-gray-400 uppercase tracking-widest">
                    Travel Date
                  </span>
                  <span className="font-black text-slate-800">
                    {localStartDate}
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setActiveView("explore")}
                  className="bg-slate-900 text-white text-xs font-black px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors uppercase tracking-widest cursor-pointer"
                >
                  Return Home
                </button>
                <button
                  onClick={() => {
                    setBookingResult(null);
                    setActivePane("availability");
                  }}
                  className="bg-white border border-gray-200 text-slate-700 text-xs font-black px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors uppercase tracking-widest cursor-pointer"
                >
                  New Booking
                </button>
              </div>
            </div>
          ) : submitting ? (
            <div className="bg-white p-12 rounded-3xl border border-gray-150 text-center flex flex-col items-center justify-center min-h-105 shadow-sm animate-fadeIn">
              <div className="relative w-24 h-24 mb-6 flex items-center justify-center select-none">
                {/* 1st SVG - Smooth circling flight track */}
                <svg
                  className="w-24 h-24 text-amber-500 animate-[spin_3.5s_linear_infinite]"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Glowing thin orbit guide */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="url(#orbitGradient)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="90 120"
                  />
                  {/* Underlay tracking circle for rich premium design depth */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#f3f4f6"
                    strokeWidth="1.5"
                    className="opacity-60"
                  />
                  <defs>
                    <linearGradient
                      id="orbitGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.1" />
                      <stop
                        offset="50%"
                        stopColor="#f59e0b"
                        stopOpacity="0.7"
                      />
                      <stop offset="100%" stopColor="#d97706" />
                    </linearGradient>
                  </defs>
                  {/* Flight Airplane Silhouette smoothly aligned within the spin ring */}
                  <g transform="translate(50, 10) rotate(90)">
                    <path
                      d="M-1.5 -12 C-0.8 -13 0.8 -13 1.5 -12 L3 -7 C7 -6 8 -6.5 14 -3 C14.6 -2.5 14.6 -2 13.5 -2 L3 -4 L0.5 2 L5 5 C5.5 5.5 5.5 6 4.5 6 L0.5 5 L-0.5 5 L-4.5 6 C-5.5 6 -5.5 5.5 -5 5 L-0.5 2 L-3 -4 L-13.5 -2 C-14.6 -2 -14.6 -2.5 -14 -3 C-8 -6.5 -7 -6 -3 -7 Z"
                      fill="#d97706"
                      className="drop-shadow-[0_1px_3px_rgba(217,119,6,0.3)]"
                    />
                  </g>
                </svg>
                {/* Micro clean center airplane icon pulsing softly */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-[pulse_1.5s_ease-in-out_infinite]">
                  <Plane className="w-7 h-7 text-amber-500 -rotate-45 drop-shadow-sm" />
                </div>
              </div>
              <h3 className="text-lg font-black text-slate-850">
                Processing Booking Direct Flight & Hotel Slots...
              </h3>
              <p className="text-xs text-amber-650 font-bold tracking-wide mt-2 animate-pulse font-mono">
                {loadingStep}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* PANE 1: OPTION AVAILABILITY DESK (Screenshots exact styles replication) */}
              {activePane === "availability" && (
                <div className="space-y-6">
                  {/* Section A: Selected Date block slider */}
                  <div className="bg-white p-5 rounded-2xl border border-gray-100/70 shadow-sm space-y-3.5">
                    <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                      <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">
                        Selected Date
                      </h3>
                      <span className="text-[10px] text-gray-400 font-extrabold font-mono">
                        {formattedLocalStartDate}
                      </span>
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none select-none">
                      {dateTabs.map((tab) => {
                        const isSelected = localStartDate === tab.formatted;
                        return (
                          <div
                            key={tab.formatted}
                            onClick={() => setLocalStartDate(tab.formatted)}
                            className={`flex-1 min-w-17.5 max-w-23.75 p-2 sm:p-2.5 rounded-xl border text-center cursor-pointer transition-all ${
                              isSelected
                                ? "bg-amber-500/10 border-amber-500 shadow-sm ring-1 ring-amber-400"
                                : "bg-white border-gray-150 hover:bg-gray-50"
                            }`}
                          >
                            <p
                              className={`text-[8px] font-extrabold uppercase tracking-wider ${isSelected ? "text-amber-600 font-black" : "text-gray-400"}`}
                            >
                              {tab.dayName}
                            </p>
                            <p className="text-sm font-black text-slate-800 my-0.5">
                              {tab.dayNum}
                            </p>
                            <p
                              className={`text-[8px] font-bold tracking-tight uppercase ${isSelected ? "text-amber-700" : "text-gray-400"}`}
                            >
                              {tab.monthName}
                            </p>
                            <p
                              className={`text-[8px] font-extrabold tracking-tight mt-0.5 font-mono ${isSelected ? "text-amber-600" : "text-gray-400"}`}
                            >
                              ${price.toFixed(0)}
                            </p>
                          </div>
                        );
                      })}

                      {/* Integrated "More Dates" popup trigger button */}
                      <button
                        onClick={() => setShowCalendar(!showCalendar)}
                        className="flex flex-col items-center justify-center p-2 rounded-xl border border-gray-150 bg-white hover:bg-gray-50 cursor-pointer min-w-17.5 max-w-21.25 shrink-0 transition-colors"
                      >
                        <Calendar className="w-4 h-4 text-slate-500 mb-1" />
                        <span className="text-[8px] font-black text-slate-650 uppercase tracking-tight">
                          More
                        </span>
                        <span className="text-[8px] font-black text-[#f59e0b] uppercase tracking-tight">
                          Dates
                        </span>
                      </button>
                    </div>

                    {/* Pop out helper inline styled Calendar popup */}
                    {showCalendar && (
                      <div className="border border-slate-150 rounded-2xl p-4 bg-white shadow-xl space-y-3 max-w-sm ml-auto select-none animate-fadeIn">
                        <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                          <button
                            type="button"
                            onClick={() => {
                              if (calMonth === 0) {
                                setCalMonth(11);
                                setCalYear((prev: number) => prev - 1);
                              } else {
                                setCalMonth((prev: number) => prev - 1);
                              }
                            }}
                            className="w-7 h-7 rounded-lg bg-gray-50 border border-gray-200 text-xs font-bold flex items-center justify-center hover:bg-gray-100"
                          >
                            <ChevronLeft className="w-3.5 h-3.5 text-slate-600" />
                          </button>
                          <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
                            {months[calMonth]} {calYear}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              if (calMonth === 11) {
                                setCalMonth(0);
                                setCalYear((prev: number) => prev + 1);
                              } else {
                                setCalMonth((prev: number) => prev + 1);
                              }
                            }}
                            className="w-7 h-7 rounded-lg bg-gray-50 border border-gray-200 text-xs font-bold flex items-center justify-center hover:bg-gray-100"
                          >
                            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                          </button>
                        </div>

                        <div className="grid grid-cols-7 gap-1 text-center font-bold text-[8px] text-gray-400 font-mono uppercase">
                          <span>Su</span>
                          <span>Mo</span>
                          <span>Tu</span>
                          <span>We</span>
                          <span>Th</span>
                          <span>Fr</span>
                          <span>Sa</span>
                        </div>

                        <div className="grid grid-cols-7 gap-1">
                          {calendarGrid.map((day, idx) => {
                            if (day === null)
                              return <div key={`empty-${idx}`} />;

                            const isPast =
                              calYear === 2026 && calMonth === 5 && day < 5;
                            const paddedMonth = String(calMonth + 1).padStart(
                              2,
                              "0",
                            );
                            const paddedDay = String(day).padStart(2, "0");
                            const cellDateStr = `${calYear}-${paddedMonth}-${paddedDay}`;
                            const isSelected = localStartDate === cellDateStr;

                            return (
                              <button
                                key={`day-${day}`}
                                type="button"
                                disabled={isPast}
                                onClick={() => {
                                  setLocalStartDate(cellDateStr);
                                  setShowCalendar(false);
                                }}
                                className={`w-7 h-7 rounded-lg text-[9px] font-black flex items-center justify-center transition-all ${
                                  isSelected
                                    ? "bg-amber-500 text-slate-950 font-black shadow-sm ring-1 ring-amber-400"
                                    : isPast
                                      ? "text-gray-250 cursor-not-allowed line-through"
                                      : "text-slate-705 bg-gray-50 hover:bg-amber-100/40 cursor-pointer"
                                }`}
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Section B: Select Tour Options Title & Card columns */}
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest pl-1">
                        Select Tour Options
                      </h3>
                      <div className="flex items-center gap-1">
                        <button className="w-6 h-6 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-slate-700">
                          <ChevronLeft className="w-3 h-3" />
                        </button>
                        <button className="w-6 h-6 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-slate-700">
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {optionsList.map((opt) => {
                        const isSelected = selectedOptionId === opt.id;
                        return (
                          <div
                            key={opt.id}
                            onClick={() => setSelectedOptionId(opt.id)}
                            className={`flex flex-col justify-between p-4 bg-white border rounded-2xl cursor-pointer transition-all ${
                              isSelected
                                ? "border-amber-500 bg-amber-500/2 ring-1 ring-amber-500 shadow-sm"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <div>
                              <h4 className="text-xs font-black text-slate-850 tracking-tight leading-tight mb-2 min-h-8 line-clamp-2">
                                {opt.title}
                              </h4>
                              <div className="flex items-baseline gap-1 mb-2">
                                <span className="text-[9px] text-gray-400 font-bold uppercase">
                                  From
                                </span>
                                <span className="text-sm font-black text-amber-600 font-mono">
                                  ${opt.price.toFixed(2)}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  alert(
                                    `Option: ${opt.title}\n\n${opt.details}`,
                                  );
                                }}
                                className="text-[10px] text-amber-500 hover:text-amber-600 font-black tracking-wider uppercase mb-4 block text-left"
                              >
                                Show Details &gt;
                              </button>

                              <div className="mt-2 mb-3">
                                {isSelected ? (
                                  <div className="w-full bg-[#f59e0b] text-white font-black text-[10px] uppercase py-2.5 rounded-xl text-center flex items-center justify-center gap-1.5 shadow-sm shadow-amber-500/10">
                                    <Check className="w-3.5 h-3.5" /> Selected
                                  </div>
                                ) : (
                                  <div className="w-full bg-white border border-gray-200 hover:bg-gray-50 text-slate-600 font-black text-[10px] uppercase py-2.5 rounded-xl text-center">
                                    Select
                                  </div>
                                )}
                              </div>
                            </div>

                            <p className="text-[9px] text-gray-400 font-semibold italic border-t border-dashed border-gray-150 pt-2.5 mt-2">
                              No additional details available for this option.
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section C: Select Pax Counters modifiers */}
                  <div className="bg-white p-5 rounded-2xl border border-gray-100/70 shadow-sm space-y-4">
                    <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest pb-2 border-b border-gray-50">
                      Select Pax
                    </h3>

                    <div className="space-y-3.5">
                      {/* Row 1: Adult */}
                      <div className="flex items-center justify-between py-1.5 border-b border-gray-100/40 pb-3">
                        <div>
                          <p className="text-xs sm:text-sm font-black text-slate-850">
                            Adult
                          </p>
                          <p className="text-[10px] font-bold text-blue-500/90 mt-0.5">
                            13 yrs and above
                          </p>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              disabled={adultsCount <= 1}
                              onClick={() =>
                                setAdultsCount((prev: number) => prev - 1)
                              }
                              className="w-7 h-7 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:pointer-events-none"
                            >
                              <Minus className="w-3 h-3 text-slate-700" />
                            </button>
                            <span className="text-sm font-black font-mono text-slate-800 w-5 text-center">
                              {adultsCount}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setAdultsCount((prev: number) => prev + 1)
                              }
                              className="w-7 h-7 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 animate-fadeIn"
                            >
                              <Plus className="w-3 h-3 text-slate-700" />
                            </button>
                          </div>
                          <p className="text-xs sm:text-sm font-black text-slate-800 font-mono w-16 text-right">
                            ${adultsTotal.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      {/* Row 2: Child */}
                      <div className="flex items-center justify-between py-1.5 border-b border-gray-100/40 pb-3">
                        <div>
                          <p className="text-xs sm:text-sm font-black text-slate-850">
                            Child
                          </p>
                          <p className="text-[10px] font-bold text-blue-500/90 mt-0.5">
                            3 to 12 yrs
                          </p>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              disabled={childrenCount <= 0}
                              onClick={() =>
                                setChildrenCount((prev: number) => prev - 1)
                              }
                              className="w-7 h-7 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:pointer-events-none"
                            >
                              <Minus className="w-3 h-3 text-slate-700" />
                            </button>
                            <span className="text-sm font-black font-mono text-slate-800 w-5 text-center">
                              {childrenCount}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setChildrenCount((prev: number) => prev + 1)
                              }
                              className="w-7 h-7 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                            >
                              <Plus className="w-3 h-3 text-slate-700" />
                            </button>
                          </div>
                          <p className="text-xs sm:text-sm font-black text-slate-800 font-mono w-16 text-right">
                            ${childrenTotal.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      {/* Row 3: Senior */}
                      <div className="flex items-center justify-between py-1.5 pb-1">
                        <div>
                          <p className="text-xs sm:text-sm font-black text-slate-850">
                            SENIOR
                          </p>
                          <p className="text-[10px] font-bold text-blue-500/90 mt-0.5">
                            60 yrs and above
                          </p>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              disabled={seniorsCount <= 0}
                              onClick={() =>
                                setSeniorsCount((prev: number) => prev - 1)
                              }
                              className="w-7 h-7 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:pointer-events-none"
                            >
                              <Minus className="w-3 h-3 text-slate-700" />
                            </button>
                            <span className="text-sm font-black font-mono text-slate-800 w-5 text-center">
                              {seniorsCount}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setSeniorsCount((prev: number) => prev + 1)
                              }
                              className="w-7 h-7 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                            >
                              <Plus className="w-3 h-3 text-slate-700" />
                            </button>
                          </div>
                          <p className="text-xs sm:text-sm font-black text-slate-800 font-mono w-16 text-right">
                            ${seniorsTotal.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section D: Entering Time layout */}
                  <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                    <p className="text-[10px] uppercase font-black text-gray-450 tracking-widest pl-0.5">
                      Enter any time within opening hours
                    </p>
                    <div className="p-3 border border-gray-200 bg-gray-50/50 rounded-xl flex items-center gap-2.5 max-w-sm pointer-events-none select-none">
                      <Clock className="w-4 h-4 text-[#f59e0b]" />
                      <span className="text-xs font-extrabold text-slate-800">
                        10:00am - 6:00pm
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* PANE 2: PERSONAL IDENTITY & EMAIL VERIFICATION (Proceeded to booking form details) */}
              {activePane === "details" && (
                <div className="bg-white rounded-3xl border border-gray-150 p-6 sm:p-8 space-y-6">
                  <div className="border-b border-gray-100 pb-3 flex justify-between items-center">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-800 uppercase tracking-wide">
                        Primary Contact Registration
                      </h3>
                      <p className="text-xs text-slate-400">
                        Step 2 of 2: Fill in official registered passport names
                        and correspondence
                      </p>
                    </div>
                    <button
                      onClick={() => setActivePane("availability")}
                      className="text-[10px] text-amber-500 font-black hover:text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200 transition-colors"
                    >
                      ← Edit Options & Seats
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] sm:text-xs font-extrabold text-gray-500 uppercase tracking-widest mb-1.5">
                          First Name (As in Passport)*
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rachel"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="w-full text-xs font-semibold p-3 border border-gray-250 bg-gray-50 rounded-xl outline-none focus:border-amber-500 font-sans uppercase"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-xs font-extrabold text-gray-500 uppercase tracking-widest mb-1.5">
                          Last Name (As in Passport)*
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Green"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="w-full text-xs font-semibold p-3 border border-gray-250 bg-gray-50 rounded-xl outline-none focus:border-amber-500 font-sans uppercase"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] sm:text-xs font-extrabold text-gray-500 uppercase tracking-widest mb-1.5">
                          Correspondence Email*
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-3.5 text-gray-450">
                            <Mail className="w-3.5 h-3.5" />
                          </span>
                          <input
                            type="email"
                            required
                            placeholder="rachel.green@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full text-xs font-semibold p-3 pl-9 border border-gray-250 bg-gray-50 rounded-xl outline-none focus:border-amber-500"
                          />
                        </div>
                        <p className="text-[9px] text-gray-400 mt-1 font-bold">
                          Dynamic ticket copies will attach instantly to this
                          address.
                        </p>
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-xs font-extrabold text-gray-500 uppercase tracking-widest mb-1.5">
                          Mobile Contact Number*
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-3.5 text-gray-450">
                            <Phone className="w-3.5 h-3.5" />
                          </span>
                          <input
                            type="tel"
                            required
                            placeholder="e.g. +1 202 555 0122"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full text-xs font-semibold p-3 pl-9 border border-gray-250 bg-gray-50 rounded-xl outline-none focus:border-amber-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] sm:text-xs font-extrabold text-gray-500 uppercase tracking-widest mb-1.5">
                          Nationality (Per Passport)*
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. United States"
                          value={nationality}
                          onChange={(e) => setNationality(e.target.value)}
                          className="w-full text-xs font-semibold p-3 border border-gray-250 bg-gray-50 rounded-xl outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-xs font-extrabold text-gray-500 uppercase tracking-widest mb-1.5">
                          Passport ID (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Z9803401"
                          value={passportNumber}
                          onChange={(e) => setPassportNumber(e.target.value)}
                          className="w-full text-xs font-semibold p-3 border border-gray-250 bg-gray-50 rounded-xl outline-none focus:border-amber-500 font-mono uppercase"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] sm:text-xs font-extrabold text-gray-500 uppercase tracking-widest mb-1.5">
                          Gender
                        </label>
                        <div className="flex gap-2">
                          {["Male", "Female", "Other"].map((g) => (
                            <button
                              key={g}
                              type="button"
                              onClick={() => setGender(g as any)}
                              className={`flex-1 py-2.5 text-xs font-black rounded-xl border transition-all ${
                                gender === g
                                  ? "bg-amber-100 border-amber-400 text-amber-950 font-black"
                                  : "bg-white border-gray-200 hover:bg-gray-50"
                              }`}
                            >
                              {g}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-xs font-extrabold text-gray-500 uppercase tracking-widest mb-1.5 font-sans">
                          Primary Age
                        </label>
                        <input
                          type="number"
                          min="3"
                          max="110"
                          value={age}
                          onChange={(e) =>
                            setAge(parseInt(e.target.value) || 25)
                          }
                          className="w-full text-xs font-semibold p-3 border border-gray-250 bg-gray-50 rounded-xl outline-none focus:border-amber-500 font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] sm:text-xs font-extrabold text-gray-500 uppercase tracking-widest mb-1.5">
                        Dietary & Special requests Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Vegetarian breakfast, airport pick-up wheelchair, double bed preferences."
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        className="w-full text-xs font-semibold p-3 border border-gray-250 bg-gray-50 rounded-xl outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="bg-emerald-50 border border-emerald-150 p-4 rounded-xl flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-black text-emerald-800">
                          Complimentary 100% Booking Direct Secured
                        </p>
                        <p className="text-[10px] text-emerald-650 font-bold mt-0.5 leading-snug">
                          No instant credit card deduction required today.
                          Finalize your excursion credentials and download your
                          high-resolution custom traveler pass.
                        </p>
                      </div>
                    </div>

                    <div className="pt-2"></div>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT SIDEbar: Sticky Receipt Card summary aligning with screenshot style */}
        {!bookingResult && (
          <div className="lg:col-span-4">
            <div
              className="bg-white/80 backdrop-blur-md p-5 rounded-3xl border border-gray-200/60 shadow-xl shadow-slate-200/40 sticky top-28 flex flex-col space-y-5"
              id="checkout-sidebar-card"
            >
              <div className="space-y-4">
                <h3 className="text-sm font-black text-slate-800 pb-2">
                  Booking Summary
                </h3>

                {/* Tour Highlight Card */}
                <div className="flex gap-4 items-center relative group p-1 -mx-1">
                  <div className="w-20 h-20 rounded-xl overflow-hidden shadow-sm shrink-0 relative">
                    <img
                      src={tour.mainImage}
                      alt={tour.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col flex-1 pr-6">
                    <span className="text-[10px] text-amber-600 font-black uppercase tracking-widest mb-1">
                      {tour.destinationCountry} • {tour.durationDays} Days /{" "}
                      {Math.max(0, tour.durationDays - 1)} Nights
                    </span>
                    <h4 className="text-sm font-black text-slate-800 leading-tight mb-1.5 line-clamp-2">
                      {tour.title}
                    </h4>
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-emerald-500" />
                      <span className="text-[11px] text-gray-500 font-bold">
                        {tour.rating} Outstanding{" "}
                        <span className="font-medium">
                          ({tour.reviewsCount} reviews)
                        </span>
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveView("tour-detail")}
                    className="absolute top-1 right-1 p-1.5 text-gray-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                    title="Remove from cart"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3 text-xs text-slate-600 bg-slate-50/80 p-4 rounded-2xl border border-slate-150">
                  <div className="flex justify-between items-start gap-3">
                    <span className="font-bold text-gray-500 shrink-0">
                      Option Selected
                    </span>
                    <span className="text-right font-black text-slate-800 leading-snug">
                      {selectedOptionName}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3">
                    <span className="font-bold text-gray-500">Date</span>
                    <span className="text-right font-semibold text-slate-800">
                      {formattedLocalStartDate}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3">
                    <span className="font-bold text-gray-500">Time</span>
                    <span className="text-right font-black text-amber-700 bg-amber-100/50 px-2.5 py-1 rounded-md">
                      10:00 AM - 6:00 PM
                    </span>
                  </div>
                </div>

                <div className="flex flex-col pt-2 px-2 space-y-1.5">
                  <span className="text-[11px] font-black text-slate-800 mb-1 tracking-wide uppercase">
                    Participant Breakdown
                  </span>
                  {adultsCount > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-medium text-gray-600">
                        {adultsCount} × Adult
                      </span>
                      <span className="text-[11px] font-black font-mono text-slate-800">
                        ${adultsTotal.toFixed(2)}
                      </span>
                    </div>
                  )}
                  {childrenCount > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-medium text-gray-600">
                        {childrenCount} × Child
                      </span>
                      <span className="text-[11px] font-black font-mono text-slate-800">
                        ${childrenTotal.toFixed(2)}
                      </span>
                    </div>
                  )}
                  {seniorsCount > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-medium text-gray-600">
                        {seniorsCount} × Senior
                      </span>
                      <span className="text-[11px] font-black font-mono text-slate-800">
                        ${seniorsTotal.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-end pt-4 border-t border-dashed border-gray-200 mt-2">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
                      Total Amount
                    </span>
                    <span className="text-sm font-black text-slate-800">
                      Due Today
                    </span>
                  </div>
                  <span className="text-2xl font-black text-amber-600 font-mono tracking-tight">
                    ${totalCost.toFixed(2)}
                  </span>
                </div>
              </div>

              {formError && (
                <div className="text-xs font-bold text-red-600 bg-red-50 p-3 rounded-xl border border-red-100 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0 text-red-500 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <button
                type="button"
                disabled={submitting}
                onClick={async (e) => {
                  setFormError(null);
                  if (!localStartDate) {
                    setFormError("Please select a travel starting date.");
                    return;
                  }
                  if (adultsCount + childrenCount + seniorsCount <= 0) {
                    setFormError(
                      "Please configure travelers count to at least 1 person.",
                    );
                    return;
                  }

                  if (activePane === "availability") {
                    setActivePane("details");
                    // scroll to top smoothly
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else {
                    // details pane validation
                    if (
                      !firstName.trim() ||
                      !lastName.trim() ||
                      !email.trim() ||
                      !phone.trim() ||
                      !nationality.trim()
                    ) {
                      setFormError(
                        "Please fill in all mandatory primary registered identity details.",
                      );
                      return;
                    }
                    await executeBooking();
                  }
                }}
                className={`w-full text-white text-xs sm:text-sm uppercase tracking-wider font-extrabold py-3 md:py-3.5 rounded-xl transition-all cursor-pointer shadow-lg active:scale-[0.98] outline-none flex items-center justify-center gap-2 ${
                  bookingResult
                    ? "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20"
                    : "bg-amber-500 hover:bg-amber-600 shadow-amber-500/20"
                }`}
              >
                {bookingResult ? (
                  <span className="flex items-center gap-2 text-white">
                    <Check className="w-4 h-4" />
                    Booking is successfully done
                  </span>
                ) : submitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                    Processing...
                  </span>
                ) : activePane === "availability" ? (
                  "Next Step"
                ) : (
                  "Complete Booking"
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
