import React, { useState, useMemo } from "react";
import { Tour } from "../types";
import {
  Calendar,
  Users,
  MapPin,
  Check,
  X,
  Shield,
  Star,
  Clock,
  Heart,
  Award,
  ArrowLeft,
  ArrowRight,
  UserPlus,
  ChevronDown,
  ChevronRight,
  Globe,
  ChevronLeft,
  Sparkles,
  Plus,
  Minus,
  Image as ImageIcon,
} from "lucide-react";

interface DetailProps {
  tour: Tour;
  setActiveView: (view: string) => void;
  onProceedToBooking: (bookingDraft: {
    adultsCount: number;
    childrenCount: number;
    startDate: string;
    roomType: "Twin sharing" | "Double" | "Single supplement";
    guideRequired: boolean;
    totalCost: number;
  }) => void;
}

// Registry of scenic alternative photos matching destination countries for realistic grid mosaics
const galleryMap: Record<string, { img1: string; img2: string }> = {
  "vn-grand-highlight": {
    img1: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80",
    img2: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80",
  },
  "th-amazing-kingdom": {
    img1: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=600&q=80",
    img2: "https://images.unsplash.com/photo-1552603305-b11408793725?auto=format&fit=crop&w=600&q=80",
  },
  "cbd-angkor-wonder": {
    img1: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=600&q=80",
    img2: "https://images.unsplash.com/photo-1527786356703-4b1000d1c56f?auto=format&fit=crop&w=600&q=80",
  },
  "id-bali-temple": {
    img1: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80",
    img2: "https://images.unsplash.com/photo-1554481923-a6918bd997bc?auto=format&fit=crop&w=600&q=80",
  },
  "jp-classic-golden": {
    img1: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
    img2: "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=600&q=80",
  },
  "ch-alpine-wonder": {
    img1: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=600&q=80",
    img2: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=600&q=80",
  },
  "kr-culture-modern": {
    img1: "https://images.unsplash.com/photo-1538669715515-5c377875a18f?auto=format&fit=crop&w=600&q=80",
    img2: "https://images.unsplash.com/photo-1578345218746-50a229b3d0f8?auto=format&fit=crop&w=600&q=80",
  },
  "it-classic-tour": {
    img1: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=600&q=80",
    img2: "https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?auto=format&fit=crop&w=600&q=80",
  },
};

export default function Detail({
  tour,
  setActiveView,
  onProceedToBooking,
}: DetailProps) {
  // Booking Calculator States
  const [startDate, setStartDate] = useState(
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
  );
  const [adultsCount, setAdultsCount] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [roomType, setRoomType] = useState<
    "Twin sharing" | "Double" | "Single supplement"
  >("Twin sharing");
  const [guideRequired, setGuideRequired] = useState(false);

  // TripGoAsia Custom Step-by-Step interactive booking selector states
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [checkingVacancy, setCheckingVacancy] = useState(false);
  const [packageAddon, setPackageAddon] = useState<
    "standard" | "deluxe" | "vip"
  >("standard");
  const [showCalendar, setShowCalendar] = useState(false);
  const [calMonth, setCalMonth] = useState(5); // June (0-indexed is 5)
  const [calYear, setCalYear] = useState(2026);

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

  // Custom calendar days helper generator
  const calendarGrid = useMemo(() => {
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const firstDayOfWeek = new Date(calYear, calMonth, 1).getDay(); // 0 is Sunday, 1 is Monday...
    const cells = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(d);
    }
    return cells;
  }, [calMonth, calYear]);

  const nextCalMonth = calMonth === 11 ? 0 : calMonth + 1;
  const nextCalYear = calMonth === 11 ? calYear + 1 : calYear;

  const nextCalendarGrid = useMemo(() => {
    const daysInMonth = new Date(nextCalYear, nextCalMonth + 1, 0).getDate();
    const firstDayOfWeek = new Date(nextCalYear, nextCalMonth, 1).getDay();
    const cells = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(d);
    }
    return cells;
  }, [nextCalMonth, nextCalYear]);

  const formattedSelectedDate = useMemo(() => {
    if (!startDate) return "Select a date";
    const d = new Date(startDate);
    if (isNaN(d.getTime())) return "Select a date";
    return d.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }, [startDate]);

  const selectCalendarDay = (day: number) => {
    const paddedMonth = String(calMonth + 1).padStart(2, "0");
    const paddedDay = String(day).padStart(2, "0");
    setStartDate(`${calYear}-${paddedMonth}-${paddedDay}`);
    setShowCalendar(false);
  };

  const isPastDate = (day: number) => {
    if (calYear < 2026) return true;
    if (calYear > 2026) return false;
    if (calMonth < 5) return true;
    if (calMonth > 5) return false;
    return day < 5; // Simulated today date is June 5th, 2026
  };

  const packagePriceDiff = useMemo(() => {
    if (packageAddon === "deluxe") return 25;
    if (packageAddon === "vip") return 65;
    return 0;
  }, [packageAddon]);

  const actualPricePerPerson = useMemo(() => {
    return (tour.discountPrice || tour.pricePerPerson) + packagePriceDiff;
  }, [tour.discountPrice, tour.pricePerPerson, packagePriceDiff]);

  // Expanded Sections State for the collapsible accordions
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    highlights: true,
    inclusions: false,
    confirmation: false,
    important: false,
    cancellation: false,
    general: false,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const price = tour.discountPrice || tour.pricePerPerson;

  // Live total price quote calculator using our custom step-by-step variables
  const calculatedCost = useMemo(() => {
    const adultsBase = actualPricePerPerson * adultsCount;
    const childrenBase = actualPricePerPerson * 0.75 * childrenCount; // Kids get 25% off
    const tourDuration = tour.durationDays;

    // Guide adds a flat $50/day per traveler
    const guideAddition = guideRequired
      ? 50 * (adultsCount + childrenCount) * tourDuration
      : 0;

    // Single supplement adds extra room cost
    const roomSupplement =
      roomType === "Single supplement" ? 80 * tourDuration : 0;

    return adultsBase + childrenBase + guideAddition + roomSupplement;
  }, [
    actualPricePerPerson,
    adultsCount,
    childrenCount,
    roomType,
    guideRequired,
    tour.durationDays,
  ]);

  const hasDiscount = !!tour.discountPrice;

  const handleCheckAvailability = () => {
    if (!startDate) {
      alert("Please select a date first.");
      setShowCalendar(true);
      return;
    }
    setCheckingVacancy(true);
    setTimeout(() => {
      setCheckingVacancy(false);
      onProceedToBooking({
        adultsCount: 2,
        childrenCount: 0,
        startDate,
        roomType: "Twin sharing",
        guideRequired: false,
        totalCost: price * 2,
      });
    }, 150);
  };

  // Lookup secondary photos
  const secondaryPics = galleryMap[tour.id] || {
    img1: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80",
    img2: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
  };

  return (
    <div className="bg-[#fcfbf9] pb-24">
      {/* Dynamic Breadcrumbs & Back Link banner bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col flex-wrap lg:flex-row justify-between items-start lg:items-center gap-3">
          <button
            onClick={() => setActiveView("explore")}
            className="hover:text-amber-600 text-slate-800 text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-amber-500" /> Back to
            Packages
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Authentic Multi-Photo Grid Collage */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 rounded-2xl overflow-hidden mb-8 h-62.5 md:h-87.5 shadow-sm relative border border-gray-100">
          {/* Large Main Photo */}
          <div className="md:col-span-2 relative h-full">
            <img
              src={tour.mainImage}
              alt={tour.title}
              className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.01]"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            {/* Show all photos button badge positioned exact bottom-left */}
            <button className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md shadow-md text-slate-900 text-xs font-black py-2.5 px-4 rounded-xl border border-gray-100 flex items-center gap-1.5 hover:bg-slate-50 transition-all select-none">
              <ImageIcon className="w-3.5 h-3.5 text-slate-800" /> Show all
              photos
            </button>
          </div>

          {/* First Secondary Photo */}
          <div className="hidden md:block relative h-full">
            <img
              src={secondaryPics.img1}
              alt="Holiday scenery"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </div>

          {/* Second Secondary Photo */}
          <div className="hidden md:block relative h-full">
            <img
              src={secondaryPics.img2}
              alt="Scenic excursion"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </div>
        </div>

        {/* 2-Column Core Layout: Specs & Accordions left, Booking calculator summary right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT SIDE: Specifications Checklists and Accordions Group (Colspan - 8) */}
          <div className="lg:col-span-8 space-y-8 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100/85 shadow-sm">
            {/* Headers Titles Panel */}
            <div className="border-b border-gray-50 pb-5">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="bg-amber-100 text-amber-800 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                  {tour.destinationCountry}
                </span>
                <span className="bg-slate-100 text-slate-600 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded">
                  Code: {tour.code}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                {tour.title}
              </h1>
              <p className="text-amber-500 font-extrabold italic text-xs sm:text-sm mt-1">
                "{tour.tagline}"
              </p>
            </div>

            {/* Specifications Grid Stack matching screenshot */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8 pb-8 border-b border-gray-100/90">
              {/* Stat 1: Open Status */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100/50">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[13px] font-extrabold text-slate-800 flex items-center gap-1">
                    Open today{" "}
                    <ChevronRight className="w-3 h-3 text-gray-400 shrink-0" />
                  </h4>
                  <p className="text-xs text-slate-500 font-bold mt-0.5">
                    09:30 am - 06:30 pm
                  </p>
                </div>
              </div>

              {/* Stat 2: Active language */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100/50">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[13px] font-extrabold text-slate-800">
                    Language
                  </h4>
                  <p className="text-xs text-slate-500 font-bold mt-0.5">
                    English
                  </p>
                </div>
              </div>

              {/* Stat 3: Duration info */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100/50">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[13px] font-extrabold text-slate-800">
                    Duration
                  </h4>
                  <p className="text-xs text-slate-500 font-bold mt-0.5">
                    {tour.durationDays} Days /{" "}
                    {Math.max(0, tour.durationDays - 1)} Nights
                  </p>
                </div>
              </div>

              {/* Stat 4: Cancellation notices policy */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center shrink-0 border border-rose-100/50">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[13px] font-extrabold text-slate-800">
                    Cancellation Policy
                  </h4>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed mt-0.5">
                    In case Tours or Tickets cancelled after Booking 100 %
                    charges will be applicable.
                  </p>
                </div>
              </div>

              {/* Stat 5: Transfers available */}
              <div className="flex items-start gap-3.5 md:col-span-2">
                <div className="w-10 h-10 rounded-xl bg-[#fffbeb] text-[#f59e0b] flex items-center justify-center shrink-0 border border-amber-100/50">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[13px] font-extrabold text-slate-800">
                    Transfers Available
                  </h4>
                  <p className="text-xs text-slate-500 font-bold mt-0.5">
                    Private premium executive SUV shuttle services customized on
                    traveler details.
                  </p>
                </div>
              </div>
            </div>

            {/* Accordions Group Stack matching design */}
            <div className="space-y-1">
              {/* Accordion 1: Highlights */}
              <div className="border-b border-gray-100 py-4.5">
                <button
                  onClick={() => toggleSection("highlights")}
                  className="w-full flex justify-between items-center text-left py-1 text-slate-800 hover:text-amber-500 transition-colors select-none font-sans"
                >
                  <span className="font-extrabold text-[15px] tracking-tight text-slate-800">
                    Highlights
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${expandedSections.highlights ? "rotate-180 text-amber-500" : ""}`}
                  />
                </button>
                {expandedSections.highlights && (
                  <div className="pt-3.5 pb-2 text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2 animate-fadeIn font-semibold">
                    <p>
                      Experience an exquisitely prepared itinerary covering
                      iconic destinations and luxury resort villas.
                    </p>
                    <ul className="list-disc pl-5 space-y-1 mt-2 text-slate-500">
                      {tour.citiesCovered.map((city, idx) => (
                        <li key={idx}>
                          Delve deep into historical monuments and scenic
                          landmarks in{" "}
                          <span className="text-slate-900 font-extrabold">
                            {city}
                          </span>
                        </li>
                      ))}
                      <li>
                        Escorted by professional, licensed English-fluent
                        regional guides.
                      </li>
                      <li>
                        Travel comfortably with first-class private airline
                        transfers completely inclusive.
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Accordion 2: Inclusions */}
              <div className="border-b border-gray-100 py-4.5">
                <button
                  onClick={() => toggleSection("inclusions")}
                  className="w-full flex justify-between items-center text-left py-1 text-slate-800 hover:text-amber-500 transition-colors select-none font-sans"
                >
                  <span className="font-extrabold text-[15px] tracking-tight text-slate-800">
                    Inclusions
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${expandedSections.inclusions ? "rotate-180 text-amber-500" : ""}`}
                  />
                </button>
                {expandedSections.inclusions && (
                  <div className="pt-3.5 pb-2 text-xs sm:text-sm text-slate-600 leading-relaxed space-y-3.5 animate-fadeIn font-semibold">
                    <div>
                      <h5 className="font-extrabold text-emerald-600 mb-2 flex items-center gap-1 text-[11px] uppercase tracking-wider">
                        ✓ Included in Package price:
                      </h5>
                      <ul className="list-disc pl-5 space-y-1.5 text-slate-600 font-semibold">
                        {tour.whatsIncluded.map((inc, idx) => (
                          <li key={idx}>{inc}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-2 border-t border-dashed border-gray-150">
                      <h5 className="font-extrabold text-rose-500 mb-2 flex items-center gap-1 text-[11px] uppercase tracking-wider">
                        ✕ Excluded from pricing list:
                      </h5>
                      <ul className="list-disc pl-5 space-y-1.5 text-slate-600 font-semibold">
                        {tour.whatsExcluded.map((exc, idx) => (
                          <li key={idx}>{exc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Accordion 3: Confirmation */}
              <div className="border-b border-gray-100 py-4.5">
                <button
                  onClick={() => toggleSection("confirmation")}
                  className="w-full flex justify-between items-center text-left py-1 text-slate-800 hover:text-amber-500 transition-colors select-none font-sans"
                >
                  <span className="font-extrabold text-[15px] tracking-tight text-slate-800">
                    Confirmation
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${expandedSections.confirmation ? "rotate-180 text-amber-500" : ""}`}
                  />
                </button>
                {expandedSections.confirmation && (
                  <div className="pt-3.5 pb-2 text-xs text-slate-600 leading-relaxed animate-fadeIn font-semibold">
                    <p>
                      Confirmation of this premium holiday reservation is issued
                      instantly at the time of your digital traveler
                      submissions. Printable verification certificates, custom
                      boarding QR passes, and automated booking receipts will be
                      dispatched directly to your outboxes immediately.
                      Paperless mobile entries are accepted at check-in
                      counters.
                    </p>
                  </div>
                )}
              </div>

              {/* Accordion 4: Important Information */}
              <div className="border-b border-gray-100 py-4.5">
                <button
                  onClick={() => toggleSection("important")}
                  className="w-full flex justify-between items-center text-left py-1 text-slate-800 hover:text-amber-500 transition-colors select-none font-sans"
                >
                  <span className="font-extrabold text-[15px] tracking-tight text-slate-800">
                    Important Information
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${expandedSections.important ? "rotate-180 text-amber-500" : ""}`}
                  />
                </button>
                {expandedSections.important && (
                  <div className="pt-3.5 pb-2 text-xs text-slate-600 leading-relaxed mt-1 font-semibold space-y-2">
                    <p>
                      • Infant seats are available upon separate request during
                      private transfers.
                    </p>
                    <p>
                      • Children must be accompanied by at least one adult
                      traveler.
                    </p>
                    <p>
                      • Please specify any wheelchair accessibility or physical
                      assistance requirements in the "Special Requests" entry
                      box.
                    </p>
                    <p>
                      • Comfortable walking shoes, sunscreen protection, and
                      travel water hydration flasks are strongly recommended.
                    </p>
                  </div>
                )}
              </div>

              {/* Accordion 5: Cancellation Policy */}
              <div className="border-b border-gray-100 py-4.5">
                <button
                  onClick={() => toggleSection("cancellation")}
                  className="w-full flex justify-between items-center text-left py-1 text-slate-800 hover:text-amber-500 transition-colors select-none font-sans"
                >
                  <span className="font-extrabold text-[15px] tracking-tight text-slate-800">
                    Cancellation Policy
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${expandedSections.cancellation ? "rotate-180 text-amber-500" : ""}`}
                  />
                </button>
                {expandedSections.cancellation && (
                  <div className="pt-3.5 pb-2 text-xs text-slate-600 leading-relaxed animate-fadeIn font-semibold">
                    <p>
                      Our standard cancellations allow 100% money-back refunds
                      if requested up to 15 days before the scheduled trip
                      departure window. In case tours or sky cable tickets are
                      cancelled within 15 days of departure, 100% of the total
                      charges will be applicable as we secure upfront boutique
                      hotel coordinates and regional driver scheduling.
                    </p>
                  </div>
                )}
              </div>

              {/* Accordion 6: General Description */}
              <div className="border-b border-gray-100 py-4.5">
                <button
                  onClick={() => toggleSection("general")}
                  className="w-full flex justify-between items-center text-left py-1 text-slate-800 hover:text-amber-500 transition-colors select-none font-sans"
                >
                  <span className="font-extrabold text-[15px] tracking-tight text-slate-800">
                    General Description
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${expandedSections.general ? "rotate-180 text-amber-500" : ""}`}
                  />
                </button>
                {expandedSections.general && (
                  <div className="pt-3.5 pb-2 text-xs text-slate-600 leading-relaxed animate-fadeIn font-semibold">
                    <p className="mb-3">{tour.description}</p>

                    {/* Itinerary daily schedule display */}
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <h5 className="font-bold text-slate-800 mb-3 text-xs uppercase tracking-wider">
                        Historical Excursion Itinerary Timeline:
                      </h5>
                      <div className="space-y-4">
                        {tour.itinerary.map((day) => (
                          <div
                            key={day.day}
                            className="flex gap-3 items-start border-l-2 border-amber-500 pl-4 py-1"
                          >
                            <div>
                              <p className="text-xs font-bold text-slate-900 uppercase">
                                Day {day.day}: {day.title}
                              </p>
                              <p className="text-xs text-slate-500 leading-snug mt-1 font-medium">
                                {day.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Interactive Live calculations & Orange booking checkout card (Colspan - 4) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-xl sticky top-28 space-y-5">
            {/* Custom Date selection widget */}
            {bookingStep === 1 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex justify-between items-baseline pb-1.5 border-b border-gray-150">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider font-sans">
                    Price starts at
                  </span>
                  <div className="text-right">
                    {hasDiscount && (
                      <span className="text-xs text-slate-400 line-through mr-1.5 font-mono">
                        ${tour.pricePerPerson}
                      </span>
                    )}
                    <span className="text-2xl font-black text-slate-800 font-sans">
                      USD {price}
                    </span>
                  </div>
                </div>

                {/* Custom Date Box Input styled precisely like the TripGoAsia layout */}
                <div className="space-y-1.5 text-left">
                  <label className="block text-[10px] sm:text-xs font-extrabold text-slate-500 uppercase tracking-widest">
                    Select a date
                  </label>
                  <div className="relative">
                    <div
                      onClick={() => setShowCalendar(!showCalendar)}
                      className="w-full text-xs font-black p-3.5 border border-gray-200 bg-white rounded-xl shadow-sm outline-none cursor-pointer flex items-center justify-between hover:border-amber-500 transition-colors"
                    >
                      <span
                        className={`${startDate ? "text-slate-800" : "text-gray-400"} font-extrabold`}
                      >
                        {formattedSelectedDate}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-gray-400 transition-transform ${showCalendar ? "rotate-180 text-amber-500" : ""}`}
                      />
                    </div>

                    {/* Screenshot-matched Two Months Modal Overlay */}
                    {showCalendar && (
                      <div className="fixed inset-0 top-15 z-30 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
                        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-175 p-6 relative flex flex-col max-h-[85vh] mx-auto overflow-hidden">
                          {/* Header */}
                          <div className="flex justify-between items-center mb-6 pl-1 pr-2">
                            <h2 className="text-lg font-black text-slate-800 tracking-tight text-center flex-1">
                              Selected Date
                            </h2>
                            <button
                              onClick={() => setShowCalendar(false)}
                              className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-slate-800 transition-colors absolute right-4 top-5"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 pl-2 pr-4 pb-4 scrollbar-thin scrollbar-thumb-gray-200">
                            {/* Months Header with Arrows */}
                            <div className="flex items-center justify-between mb-8">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (calMonth === 0) {
                                    setCalMonth(11);
                                    setCalYear((prev) => prev - 1);
                                  } else {
                                    setCalMonth((prev) => prev - 1);
                                  }
                                }}
                                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-slate-800 transition-colors"
                              >
                                <ChevronLeft className="w-5 h-5" />
                              </button>

                              <div className="flex-1 flex text-center">
                                <div className="flex-1 text-sm font-black text-slate-800 tracking-wide">
                                  {months[calMonth]} {calYear}
                                </div>
                                <div className="flex-1 text-sm font-black text-slate-800 tracking-wide hidden md:block">
                                  {months[nextCalMonth]} {nextCalYear}
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (calMonth === 11) {
                                    setCalMonth(0);
                                    setCalYear((prev) => prev + 1);
                                  } else {
                                    setCalMonth((prev) => prev + 1);
                                  }
                                }}
                                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-slate-800 transition-colors"
                              >
                                <ChevronRight className="w-5 h-5" />
                              </button>
                            </div>

                            {/* 2 Months Grids Side by Side */}
                            <div className="flex flex-col md:flex-row gap-8">
                              {/* Left Month */}
                              <div className="flex-1">
                                <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-gray-400 font-extrabold pb-4">
                                  <span>Sun</span>
                                  <span>Mon</span>
                                  <span>Tue</span>
                                  <span>Wed</span>
                                  <span>Thu</span>
                                  <span>Fri</span>
                                  <span>Sat</span>
                                </div>
                                <div className="grid grid-cols-7 gap-y-6 gap-x-1 justify-items-center">
                                  {calendarGrid.map((day, idx) => {
                                    if (day === null)
                                      return (
                                        <div
                                          key={`empty-left-${idx}`}
                                          className="w-9"
                                        />
                                      );

                                    const isPast = isPastDate(day);
                                    const paddedMonth = String(
                                      calMonth + 1,
                                    ).padStart(2, "0");
                                    const paddedDay = String(day).padStart(
                                      2,
                                      "0",
                                    );
                                    const cellDateStr = `${calYear}-${paddedMonth}-${paddedDay}`;
                                    const isSelected =
                                      startDate === cellDateStr;

                                    return (
                                      <div
                                        key={`day-left-${day}`}
                                        className="flex flex-col items-center justify-center relative h-10 w-10"
                                      >
                                        <button
                                          type="button"
                                          disabled={isPast}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            selectCalendarDay(day);
                                          }}
                                          className={`w-9 h-9 rounded-xl text-sm font-black transition-all flex items-center justify-center ${
                                            isSelected
                                              ? "bg-[#f59e0b] text-white shadow-md"
                                              : isPast
                                                ? "text-gray-300 cursor-not-allowed"
                                                : "text-slate-700 hover:bg-amber-100 hover:text-amber-700 cursor-pointer border border-transparent hover:border-amber-200"
                                          }`}
                                        >
                                          {day}
                                        </button>
                                        {!isPast && (
                                          <span
                                            className={`text-[9px] font-black absolute -bottom-3.5 ${isSelected ? "text-amber-500" : "text-emerald-500"} tracking-tighter`}
                                          >
                                            {price.toFixed(2)}
                                          </span>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Right Month (Hidden on small screens) */}
                              <div className="flex-1 hidden md:block pl-2">
                                <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-gray-400 font-extrabold pb-4">
                                  <span>Sun</span>
                                  <span>Mon</span>
                                  <span>Tue</span>
                                  <span>Wed</span>
                                  <span>Thu</span>
                                  <span>Fri</span>
                                  <span>Sat</span>
                                </div>
                                <div className="grid grid-cols-7 gap-y-6 gap-x-1 justify-items-center">
                                  {nextCalendarGrid.map((day, idx) => {
                                    if (day === null)
                                      return (
                                        <div
                                          key={`empty-right-${idx}`}
                                          className="w-9"
                                        />
                                      );

                                    const paddedMonth = String(
                                      nextCalMonth + 1,
                                    ).padStart(2, "0");
                                    const paddedDay = String(day).padStart(
                                      2,
                                      "0",
                                    );
                                    const cellDateStr = `${nextCalYear}-${paddedMonth}-${paddedDay}`;
                                    const isSelected =
                                      startDate === cellDateStr;

                                    return (
                                      <div
                                        key={`day-right-${day}`}
                                        className="flex flex-col items-center justify-center relative h-10 w-10"
                                      >
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            // Handle right month day selection
                                            setCalMonth(nextCalMonth);
                                            if (nextCalYear !== calYear)
                                              setCalYear(nextCalYear);
                                            setStartDate(cellDateStr);
                                            setShowCalendar(false);
                                          }}
                                          className={`w-9 h-9 rounded-xl text-sm font-black transition-all flex items-center justify-center ${
                                            isSelected
                                              ? "bg-[#f59e0b] text-white shadow-md"
                                              : "text-slate-700 hover:bg-amber-100 hover:text-amber-700 cursor-pointer border border-transparent hover:border-amber-200"
                                          }`}
                                        >
                                          {day}
                                        </button>
                                        <span
                                          className={`text-[9px] font-black absolute -bottom-3.5 ${isSelected ? "text-amber-500" : "text-emerald-500"} tracking-tighter`}
                                        >
                                          {price.toFixed(2)}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Footer */}
                          <div className="mt-8 pt-4 border-t border-gray-100 flex items-center gap-1.5 px-2">
                            <div className="flex items-center gap-1 w-5 h-5 rounded-full bg-gray-100 justify-center text-gray-400">
                              <span className="text-[10px] font-black">$</span>
                            </div>
                            <span className="text-xs font-black text-slate-500">
                              Currency:{" "}
                              <span className="text-slate-700">USD</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Orange Button: "Check availability" with simulated load trigger */}
                <button
                  type="button"
                  disabled={checkingVacancy}
                  onClick={handleCheckAvailability}
                  className="w-full bg-[#f59e0b] hover:bg-amber-600 text-white text-xs sm:text-sm uppercase tracking-wider font-extrabold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-amber-500/10 hover:-translate-y-px disabled:opacity-80 disabled:pointer-events-none"
                >
                  {checkingVacancy ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0" />
                      Checking active vacancies...
                    </>
                  ) : (
                    <>Check availability</>
                  )}
                </button>
              </div>
            )}

            {/* STEP 2: SELECT PACKAGE STYLE ADDONS */}
            {bookingStep === 2 && (
              <div className="space-y-4 animate-fadeIn text-left">
                <div>
                  <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-0.5">
                    Select Excursion Tier
                  </h3>
                  <p className="text-[10px] text-slate-400 font-medium">
                    Choose a package style for {tour.title}
                  </p>
                </div>

                <div className="space-y-2">
                  {[
                    {
                      id: "standard",
                      name: "Standard Excursion Pass",
                      desc: "Standard temple admissions, normal regional transfers, group guide",
                      extra: 0,
                      tag: "Best Value",
                    },
                    {
                      id: "deluxe",
                      name: "VIP Deluxe Admission (+ $25)",
                      desc: "Adds sky cable skip-the-line queuing, premium buffet dining, high-floor stay options",
                      extra: 25,
                      tag: "Popular",
                    },
                    {
                      id: "vip",
                      name: "Super Premium Yacht VIP (+ $65)",
                      desc: "Adds Sunset speed-boat cruise, champagne cocktails, dedicated photographer, custom souvenirs",
                      extra: 65,
                      tag: "Ultimate Luxe",
                    },
                  ].map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setPackageAddon(p.id as any)}
                      className={`p-3 border rounded-xl cursor-pointer transition-all ${
                        packageAddon === p.id
                          ? "bg-amber-50/50 border-amber-400 shadow-sm ring-1 ring-amber-300"
                          : "bg-white border-gray-100 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-0.5">
                        <p className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                          {p.name}
                          {p.tag && (
                            <span className="text-[8px] px-1.5 py-0.5 bg-amber-100 text-amber-800 rounded font-bold uppercase tracking-wider shrink-0">
                              {p.tag}
                            </span>
                          )}
                        </p>
                        <input
                          type="radio"
                          checked={packageAddon === p.id}
                          readOnly
                          className="accent-amber-500 rounded-full cursor-pointer h-3.5 w-3.5"
                        />
                      </div>
                      <p className="text-[9px] text-slate-500 leading-snug">
                        {p.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Steppers Footers navigator buttons */}
                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setBookingStep(1)}
                    className="flex-1 py-3 text-slate-550 border border-gray-150 rounded-xl text-xs font-extrabold hover:bg-gray-50 transition-colors uppercase tracking-wider"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookingStep(3)}
                    className="flex-2 py-3 bg-[#f59e0b] hover:bg-amber-600 text-white rounded-xl text-xs font-black shadow-md transition-all uppercase tracking-wider"
                  >
                    Choose Party Size
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: PARTY SIZE SELECTOR */}
            {bookingStep === 3 && (
              <div className="space-y-4 animate-fadeIn text-left">
                <div>
                  <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-0.5">
                    Select Party Size
                  </h3>
                  <p className="text-[10px] text-slate-400 font-medium">
                    How many tickets are we securing?
                  </p>
                </div>

                <div className="space-y-3.5">
                  {/* Adults count */}
                  <div className="flex items-center justify-between p-3 border border-gray-100 rounded-xl bg-gray-50/50">
                    <div>
                      <p className="text-xs font-black text-slate-800">
                        Adults Traveler
                      </p>
                      <p className="text-[9px] text-slate-400 font-semibold font-mono">
                        12+ Years old : USD {actualPricePerPerson} / pax
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={adultsCount <= 1}
                        onClick={() => setAdultsCount((prev) => prev - 1)}
                        className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-xs font-bold flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 disabled:pointer-events-none select-none transition-colors"
                      >
                        <Minus className="w-3 h-3 text-slate-700" />
                      </button>
                      <span className="text-sm font-black font-mono text-slate-800 w-4 text-center">
                        {adultsCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAdultsCount((prev) => prev + 1)}
                        className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-xs font-bold flex items-center justify-center hover:bg-gray-100 select-none transition-colors"
                      >
                        <Plus className="w-3 h-3 text-slate-700" />
                      </button>
                    </div>
                  </div>

                  {/* Kids count */}
                  <div className="flex items-center justify-between p-3 border border-gray-100 rounded-xl bg-gray-50/50">
                    <div>
                      <p className="text-xs font-black text-slate-800">
                        Kids Traveler (25% off)
                      </p>
                      <p className="text-[9px] text-slate-400 font-semibold font-mono">
                        2-11 Years old : USD{" "}
                        {Math.round(actualPricePerPerson * 0.75)} / pax
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={childrenCount <= 0}
                        onClick={() => setChildrenCount((prev) => prev - 1)}
                        className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-xs font-bold flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 disabled:pointer-events-none select-none transition-colors"
                      >
                        <Minus className="w-3 h-3 text-slate-700" />
                      </button>
                      <span className="text-sm font-black font-mono text-slate-850 w-4 text-center">
                        {childrenCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setChildrenCount((prev) => prev + 1)}
                        className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-xs font-bold flex items-center justify-center hover:bg-gray-100 select-none transition-colors"
                      >
                        <Plus className="w-3 h-3 text-[#f59e0b]" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Navigation footers */}
                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setBookingStep(2)}
                    className="flex-1 py-3 text-slate-550 border border-gray-150 rounded-xl text-xs font-extrabold hover:bg-gray-50 transition-colors uppercase tracking-wider"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookingStep(4)}
                    className="flex-2 py-3 bg-[#f59e0b] hover:bg-amber-600 text-white rounded-xl text-xs font-black shadow-md transition-all uppercase tracking-wider"
                  >
                    Configure Rooms
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: HOTEL ROOMS & GUIDE EXTRAS */}
            {bookingStep === 4 && (
              <div className="space-y-4 animate-fadeIn text-left">
                <div>
                  <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-0.5">
                    Setup Accommodations
                  </h3>
                  <p className="text-[10px] text-slate-400 font-medium">
                    Hotel configurations and private upgrades
                  </p>
                </div>

                {/* Room settings */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                    Hotel Room setting
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {["Twin sharing", "Double", "Single"].map((opt) => {
                      const labelValue =
                        opt === "Single" ? "Single supplement" : opt;
                      const isSelected =
                        roomType ===
                        (opt === "Single" ? "Single supplement" : opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setRoomType(
                              opt === "Single"
                                ? "Single supplement"
                                : (opt as any),
                            )
                          }
                          className={`py-2 px-1 text-[9px] font-black rounded-lg text-center leading-tight border transition-all ${
                            isSelected
                              ? "bg-amber-100 border-amber-400 text-amber-950 font-black shadow-sm"
                              : "bg-white border-gray-100 text-slate-600 hover:bg-gray-50"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Local private guide upgrade */}
                <div
                  onClick={() => setGuideRequired(!guideRequired)}
                  className={`p-3 border rounded-xl flex items-center justify-between cursor-pointer transition-all ${
                    guideRequired
                      ? "bg-amber-50/50 border-amber-300 text-slate-800"
                      : "bg-white border-gray-100 text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-2 select-none">
                    <input
                      type="checkbox"
                      checked={guideRequired}
                      readOnly
                      className="accent-[#f59e0b] rounded cursor-pointer shrink-0"
                    />
                    <div>
                      <p className="text-xs text-slate-900 font-extrabold leading-tight">
                        Private Guide & SUV
                      </p>
                      <p className="text-[8px] text-slate-400 font-medium">
                        +$50 USD/day/pax
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-800 font-black font-mono">
                    +${50 * (adultsCount + childrenCount) * tour.durationDays}
                  </span>
                </div>

                {/* Footers triggers */}
                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setBookingStep(3)}
                    className="flex-1 py-3 text-slate-550 border border-gray-150 rounded-xl text-xs font-extrabold hover:bg-gray-50 transition-colors uppercase tracking-wider"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookingStep(5)}
                    className="flex-2 py-3 bg-[#f59e0b] hover:bg-amber-600 text-white rounded-xl text-xs font-black shadow-md transition-all uppercase tracking-wider"
                  >
                    Review Valuation
                  </button>
                </div>
              </div>
            )}

            {/* STEP 5: GRAND REVIEW & BOOK SUBMISSION */}
            {bookingStep === 5 && (
              <div className="space-y-4 animate-fadeIn text-left">
                <div>
                  <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-0.5">
                    Booking Proposal Summary
                  </h3>
                  <p className="text-[10px] text-slate-400 font-medium">
                    Review your step-by-step custom layout quote
                  </p>
                </div>

                <div className="border border-amber-100/60 bg-amber-50/10 rounded-xl p-3 text-slate-700 text-xs space-y-2 font-medium">
                  <div className="flex justify-between pb-1 border-b border-gray-100/50">
                    <span className="text-slate-400 text-[10px]">Tours:</span>
                    <span className="font-extrabold text-slate-800 text-right max-w-37.5 truncate">
                      {tour.title}
                    </span>
                  </div>
                  <div className="flex justify-between pb-1 border-b border-gray-100/50 font-mono text-[10px]">
                    <span className="text-slate-400 font-sans">Date:</span>
                    <span className="font-black text-slate-800">
                      {formattedSelectedDate}
                    </span>
                  </div>
                  <div className="flex justify-between pb-1 border-b border-gray-100/50">
                    <span className="text-slate-400 text-[10px]">
                      Excursion Tier:
                    </span>
                    <span className="font-extrabold capitalize text-slate-800">
                      {packageAddon} package
                    </span>
                  </div>
                  <div className="flex justify-between pb-1 border-b border-gray-100/50 font-mono text-[10px]">
                    <span className="text-slate-400 font-sans">Travelers:</span>
                    <span className="font-black text-slate-800">
                      {adultsCount} Adults{" "}
                      {childrenCount > 0 && `, ${childrenCount} Kids`}
                    </span>
                  </div>
                  <div className="flex justify-between pb-1 border-b border-gray-100/50">
                    <span className="text-slate-400 text-[10px]">
                      Hotel / Rooms:
                    </span>
                    <span className="font-extrabold text-slate-800">
                      {roomType}
                    </span>
                  </div>
                  {guideRequired && (
                    <div className="flex justify-between font-mono text-[10px]">
                      <span className="text-slate-400 font-sans">
                        SUV Guide addition:
                      </span>
                      <span className="font-black text-emerald-600 font-sans uppercase">
                        YES (INCLUDED)
                      </span>
                    </div>
                  )}
                </div>

                {/* Subtotal evaluation box */}
                <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-200/50 text-center">
                  <p className="text-[9px] text-amber-800 uppercase font-black tracking-wider mb-0.5">
                    GRAND ESTIMATED AMOUNT
                  </p>
                  <p className="text-2xl font-black text-[#f59e0b] font-mono">
                    ${calculatedCost.toLocaleString()}{" "}
                    <span className="text-xs text-slate-600">USD</span>
                  </p>
                  <span className="text-[8px] font-bold text-gray-400 mt-1 block items-center justify-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                    Vacancies Confirmed - Guarantee Lock Active
                  </span>
                </div>

                {/* Check availability / Proceed button to traveler-form page */}
                <button
                  type="button"
                  onClick={() => {
                    onProceedToBooking({
                      adultsCount,
                      childrenCount,
                      startDate,
                      roomType,
                      guideRequired,
                      totalCost: calculatedCost,
                    });
                  }}
                  className="w-full bg-[#f59e0b] hover:bg-amber-600 text-white text-xs sm:text-sm uppercase tracking-wide font-extrabold py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer shadow-amber-500/10 hover:-translate-y-px"
                >
                  <UserPlus className="w-4 h-4 shrink-0" /> Proceed to Details
                </button>

                <button
                  type="button"
                  onClick={() => setBookingStep(4)}
                  className="w-full text-center text-[10px] text-gray-450 hover:text-amber-500 font-bold transition-all"
                >
                  ← Go back & adjust options
                </button>
              </div>
            )}

            <p className="text-center text-[10px] text-gray-400 font-bold flex items-center justify-center gap-1 select-none pt-1">
              <Shield className="w-3.5 h-3.5 text-[#f59e0b] shrink-0" />{" "}
              Authorized International Travel Partner
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
