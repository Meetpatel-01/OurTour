import React from "react";
import { Booking } from "../types";
import { api } from "../api";
import { tours } from "../data/tours";
import {
  Archive,
  Calendar,
  Users,
  MapPin,
  ChevronRight,
  FileText,
  Trash2,
  Mail,
  Loader2,
  CheckCircle,
  AlertCircle,
  Briefcase,
  ShieldCheck,
  Map,
} from "lucide-react";

interface BookingsListProps {
  bookings: Booking[];
  onSelectBooking: (booking: Booking) => void;
  setActiveView: (view: string) => void;
  onRefresh?: () => void;
}

export default function BookingsList({
  bookings,
  onSelectBooking,
  setActiveView,
  onRefresh,
}: BookingsListProps) {
  const [expandedId, setExpandedId] = React.useState<string | null>(null);
  const [sendingEmailId, setSendingEmailId] = React.useState<string | null>(
    null,
  );
  const [sentEmailIds, setSentEmailIds] = React.useState<string[]>([]);
  const [deletingId, setDeletingId] = React.useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = React.useState<string | null>(
    null,
  );
  const [actionError, setActionError] = React.useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleSendEmail = async (bookingId: string) => {
    setSendingEmailId(bookingId);
    setActionError(null);
    try {
      const data = (await api.sendFlyer(bookingId)) as any;
      if (data.simulated) {
        setActionError("SMTP not configured. Email saved to local Mailbox.");
        setTimeout(() => setActionError(null), 5000);
      }
      setSentEmailIds((prev) => [...prev, bookingId]);
      setTimeout(() => {
        setSentEmailIds((prev) => prev.filter((id) => id !== bookingId));
      }, 4000);
      if (onRefresh) onRefresh();
    } catch (err: any) {
      setActionError(err.message || "Failed to dispatch email flyer.");
    } finally {
      setSendingEmailId(null);
    }
  };

  const handleDeleteBooking = async (bookingId: string) => {
    setDeletingId(bookingId);
    setActionError(null);
    try {
      await api.deleteBooking(bookingId);
      setConfirmDeleteId(null);
      if (onRefresh) onRefresh();
    } catch (err: any) {
      setActionError(err.message || "Failed to delete tour booking record.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Title */}
      <div className="border-b border-gray-100 pb-4 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-amber-500 text-xs font-bold uppercase tracking-wider mb-1">
            Your Portfolio
          </p>
          <h2 className="text-2xl font-black text-slate-900 uppercase">
            My Asia Travel Bookings
          </h2>
          <p className="text-xs text-gray-500 font-semibold mt-1">
            Review existing reservations, print holiday flyer packages, or
            review itineraries.
          </p>
        </div>
        <button
          onClick={() => setActiveView("explore")}
          className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs uppercase tracking-wider font-extrabold py-2.5 px-5 rounded-full transition-all cursor-pointer"
        >
          Book a New Tour
        </button>
      </div>

      {actionError && (
        <div className="mb-6 bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 rounded-xl flex flex-col gap-2 text-xs">
          <div className="flex items-center gap-2 font-semibold">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{actionError}</span>
          </div>
          {actionError.includes("SMTP") && (
            <p className="mt-1 text-[10px] text-slate-500 bg-white/50 p-2 rounded-lg border border-rose-100">
              <strong>Tip:</strong> To enable real emails, add{" "}
              <strong>EMAIL_USER</strong>, <strong>EMAIL_PASS</strong>, and{" "}
              <strong>EMAIL_SERVICE</strong> to the <strong>Secrets</strong>{" "}
              panel in AI Studio settings.
            </p>
          )}
        </div>
      )}

      {bookings.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-sm max-w-xl mx-auto flex flex-col items-center">
          <Briefcase className="w-12 h-12 text-gray-300 animate-pulse mb-4" />
          <h3 className="text-lg font-bold text-slate-800 mb-2">
            No Bookings Recorded Yet
          </h3>
          <p className="text-xs text-gray-400 font-medium leading-relaxed mb-6">
            Explore our curated itineraries, use the live price calculator to
            tailor your package details, and finalize traveler entries to
            generate custom confirmations.
          </p>
          <button
            onClick={() => setActiveView("explore")}
            className="bg-slate-900 text-white font-extrabold text-xs py-3 px-6 rounded-full hover:bg-amber-500 hover:text-slate-950 transition-all uppercase cursor-pointer"
          >
            Browse Available Tours
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {bookings.map((booking) => {
            const isExpanded = expandedId === booking.id;
            return (
              <div
                key={booking.id}
                className={`bg-white rounded-2xl overflow-hidden border transition-all ${isExpanded ? "border-amber-200 ring-2 ring-amber-50 shadow-xl" : "border-gray-100 shadow-sm hover:shadow-md"}`}
              >
                <div className="p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center grow">
                    <div className="w-24 h-18 relative rounded-xl overflow-hidden border border-gray-100 shrink-0">
                      <img
                        src={booking.mainImage}
                        alt={booking.tourTitle}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="bg-slate-900 text-white font-black text-[9px] px-2.5 py-1 rounded-md font-mono shadow-sm">
                          REF: {booking.bookingRef}
                        </span>
                        <span className="bg-emerald-100 text-emerald-700 border border-emerald-200 font-black text-[9px] px-2.5 py-1 rounded-md uppercase tracking-widest flex items-center gap-1.5 shadow-sm">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                          {booking.status}
                        </span>
                        <span className="text-[9px] text-slate-400 font-black uppercase tracking-tighter">
                          Verified:{" "}
                          {new Date(booking.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {booking.tourTitle}
                      </h3>

                      {/* Detailed Specs list */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 font-medium mt-1.5">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-amber-500" />{" "}
                          {booking.startDate}
                        </span>
                        <span className="hidden sm:inline">|</span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-amber-500" />{" "}
                          {booking.adultsCount} Adults{" "}
                          {booking.childrenCount > 0 &&
                            `, ${booking.childrenCount} Kids`}
                        </span>
                        <span className="hidden sm:inline">|</span>
                        <span className="text-amber-600 font-extrabold font-mono">
                          ${booking.totalCost.toLocaleString()} USD
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action columns */}
                  <div className="w-full md:w-auto shrink-0 flex flex-wrap sm:flex-nowrap items-center gap-2">
                    <button
                      onClick={() => toggleExpand(booking.id)}
                      className={`font-black text-[10px] uppercase py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all grow sm:grow-0 cursor-pointer border ${isExpanded ? "bg-amber-100 text-amber-900 border-amber-200" : "bg-slate-100 text-slate-700 border-gray-200 hover:bg-slate-200"}`}
                    >
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform ${isExpanded ? "rotate-90" : ""}`}
                      />
                      {isExpanded ? "Hide" : "Review Details"}
                    </button>

                    <button
                      id={`export-flyer-btn-${booking.id}`}
                      onClick={() => {
                        console.log("Navigating to flyer for:", booking.id);
                        onSelectBooking(booking);
                      }}
                      className="bg-slate-950 hover:bg-slate-900 text-white font-black text-[10px] uppercase py-2.5 px-5 rounded-xl flex items-center justify-center gap-2 transition-all grow sm:grow-0 cursor-pointer shadow-lg shadow-slate-950/10 active:scale-95 group"
                    >
                      <FileText className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-transform" />
                      <span>Export Official Flyer</span>
                    </button>

                    {confirmDeleteId === booking.id ? (
                      <div className="bg-rose-50 border border-rose-200 p-2 rounded-xl flex gap-1 h-10.5 items-center">
                        <button
                          onClick={() => handleDeleteBooking(booking.id)}
                          className="bg-rose-600 hover:bg-rose-700 text-white text-[9px] font-black uppercase py-1.5 px-2.5 rounded-lg"
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="bg-white text-slate-600 border border-gray-200 text-[10px] font-bold py-1.5 px-2 rounded-lg"
                        >
                          X
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDeleteId(booking.id)}
                        className="bg-white hover:bg-rose-50 text-rose-500 font-bold text-xs p-2.5 rounded-xl border border-slate-100 hover:border-rose-100 transition-all flex justify-center items-center cursor-pointer group"
                      >
                        <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Expanded Flyer Content */}
                {isExpanded && (
                  <div className="border-t border-gray-100 bg-slate-50/50 p-6 animate-fadeIn">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Left: Traveler & Description */}
                      <div className="space-y-6">
                        <div>
                          <p className="text-[10px] font-black uppercase text-amber-600 tracking-widest mb-3 flex items-center gap-1.5">
                            <Users className="w-3 h-3" /> Primary Traveler
                            Identity
                          </p>
                          <div
                            id="traveler-card"
                            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group"
                          >
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <h4 className="text-sm font-black text-slate-900 group-hover:text-amber-600 transition-colors">
                                  {booking.traveler?.firstName}{" "}
                                  {booking.traveler?.lastName}
                                </h4>
                                <p className="text-[11px] text-gray-500 font-bold">
                                  {booking.traveler?.nationality} Traveler
                                </p>
                              </div>
                              <div className="px-2 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[9px] font-black text-slate-400">
                                PASSPORT:{" "}
                                {booking.traveler?.passportNumber?.substring(
                                  0,
                                  4,
                                )}
                                ***
                              </div>
                            </div>
                            <div className="space-y-1.5 pt-2 border-t border-slate-50">
                              <div className="flex items-center gap-2 text-[10px] text-gray-600 font-medium">
                                <Mail className="w-3 h-3 text-amber-500" />{" "}
                                {booking.traveler?.email}
                              </div>
                              <div className="flex items-center gap-2 text-[10px] text-gray-600 font-medium">
                                <Users className="w-3 h-3 text-amber-500" />{" "}
                                {booking.traveler?.gender}, Age{" "}
                                {booking.traveler?.age}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <p className="text-[10px] font-black uppercase text-amber-600 tracking-widest mb-3 flex items-center gap-1.5">
                            <FileText className="w-3 h-3" /> AI-Curated Journey
                            Description
                          </p>
                          <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100 italic text-xs leading-relaxed text-slate-800">
                            "
                            {booking.aiFlyerDescription ||
                              "Welcome to your tailored holiday. Prepare for amazing experiences, curated hotels, private SUV access, and breathtaking guided pathways."}
                            "
                          </div>
                        </div>

                        <div>
                          <p className="text-[10px] font-black uppercase text-amber-600 tracking-widest mb-3 flex items-center gap-1.5">
                            <ShieldCheck className="w-3 h-3" /> Included in your
                            Holiday
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            {tours
                              .find((t) => t.id === booking.tourId)
                              ?.whatsIncluded.map((item, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center gap-1.5 text-[10px] font-bold text-slate-600"
                                >
                                  <span className="w-1 h-1 bg-emerald-500 rounded-full" />
                                  <span className="truncate">{item}</span>
                                </div>
                              ))}
                          </div>
                        </div>
                      </div>

                      {/* Middle: Itinerary Highlights */}
                      <div className="space-y-6">
                        <div>
                          <p className="text-[10px] font-black uppercase text-amber-600 tracking-widest mb-3 flex items-center gap-1.5">
                            <Map className="w-3 h-3" /> Complete Journey
                            Itinerary
                          </p>
                          <div className="space-y-3 max-h-100 overflow-y-auto pr-2 custom-scrollbar">
                            {tours
                              .find((t) => t.id === booking.tourId)
                              ?.itinerary.map((day, idx) => (
                                <div
                                  key={idx}
                                  className="flex gap-3 items-start group"
                                >
                                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm text-[10px] font-black text-amber-500 group-hover:border-amber-200 transition-colors">
                                    D{day.day}
                                  </div>
                                  <div className="pt-0.5">
                                    <p className="text-[11px] font-bold text-slate-900 leading-tight mb-0.5">
                                      {day.title}
                                    </p>
                                    <p className="text-[10px] text-gray-500 leading-normal line-clamp-2 group-hover:line-clamp-none transition-all">
                                      {day.description}
                                    </p>
                                  </div>
                                </div>
                              ))}
                          </div>
                        </div>
                      </div>

                      {/* Right: Tips & Actions */}
                      <div className="space-y-6">
                        <div>
                          <p className="text-[10px] font-black uppercase text-amber-600 tracking-widest mb-3 flex items-center gap-1.5">
                            <AlertCircle className="w-3 h-3" /> Traveler
                            Intelligence Board
                          </p>
                          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <ul className="space-y-2">
                              {(
                                booking.aiTravelerTips ||
                                "- Pack light breathable clothing\n- Stay hydrated\n- Observe local temple etiquette"
                              )
                                .split("\n")
                                .filter((t) => t.trim())
                                .map((tip, idx) => (
                                  <li
                                    key={idx}
                                    className="flex gap-2 text-xs font-medium text-slate-700 items-start"
                                  >
                                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 shrink-0" />
                                    <span>
                                      {tip.replace(
                                        /^-\s*|^\*\s*|^[0-9]+\.\s*/,
                                        "",
                                      )}
                                    </span>
                                  </li>
                                ))}
                            </ul>
                          </div>
                        </div>

                        <div className="pt-2">
                          <button
                            onClick={() => handleSendEmail(booking.id)}
                            disabled={sendingEmailId !== null}
                            className={`w-full font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all border shadow-sm ${
                              sentEmailIds.includes(booking.id)
                                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                                : "bg-indigo-600 text-white hover:bg-indigo-700 border-indigo-700 shadow-indigo-100"
                            }`}
                          >
                            {sendingEmailId === booking.id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : sentEmailIds.includes(booking.id) ? (
                              <CheckCircle className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <Mail className="w-4 h-4" />
                            )}
                            {sendingEmailId === booking.id
                              ? "Dispatching Full Flyer..."
                              : sentEmailIds.includes(booking.id)
                                ? "Flyer Successfully Dispatched ✓"
                                : "Email Full Flyer to Traveler"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
