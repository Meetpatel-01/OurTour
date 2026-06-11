import React from "react";
import {
  Mail,
  Phone,
  Globe,
  User,
  Ticket,
  Search,
  Mic,
  ChevronDown,
  CheckCircle,
  ClipboardCheck,
  ChevronRight,
  Server,
  Plane,
} from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  activeView: string;
  setActiveView: (view: string) => void;
  unreadCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  bookingsCount: number;
}

export default function Layout({
  children,
  activeView,
  setActiveView,
  unreadCount,
  searchQuery,
  setSearchQuery,
  bookingsCount,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-[#fafcfd] text-slate-800 flex flex-col font-sans selection:bg-amber-100 selection:text-amber-900">
      {/* 1. Our Trip Elegant White Top Utility Bar */}
      <div className="bg-white border-b border-gray-100 py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs text-gray-500 font-medium font-sans">
          {/* Logo element positioned here for desktop double-tier layout, or we can make a clean top layout */}
          <div
            onClick={() => setActiveView("explore")}
            className="group flex cursor-pointer items-stretch gap-2.5 transition-all active:scale-95"
          >
            {/* Dynamic Accent Line */}
            <div className="w-1.5 rounded-full bg-linear-to-b from-amber-400 to-amber-600 transition-all duration-300 group-hover:h-full group-hover:-translate-y-1 h-8" />

            {/* Typography */}
            <div className="flex flex-col justify-center -space-y-1 py-0.5">
              <span className="text-2xl font-black leading-none tracking-tighter text-slate-900 transition-colors duration-300 group-hover:text-amber-600">
                OUR
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-black uppercase leading-none tracking-[0.3em] text-slate-500">
                  TRIP
                </span>
                {/* Expanding line on hover */}
                <div className="h-px w-3 bg-amber-500 transition-all duration-300 group-hover:w-6" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-5 sm:gap-7 flex-1 justify-end">
            {/* Screenshot-matched centered Search tours... input bar */}
            <div className="hidden sm:flex md:w-62.5 lg:w-75 relative items-center bg-gray-50 border border-gray-200 rounded-lg py-0.5 px-2.5 focus-within:border-[#ff9c00] focus-within:bg-white transition-all h-7">
              <Search className="w-3.5 h-3.5 text-gray-400 mr-2 shrink-0" />
              <input
                type="text"
                placeholder="Search tours..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeView !== "explore") setActiveView("explore");
                }}
                className="w-full bg-transparent text-[11px] outline-none placeholder-gray-400 py-1"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-gray-400 hover:text-slate-600 mr-1 text-xs select-none"
                >
                  ×
                </button>
              )}
              <Mic className="w-3.5 h-3.5 text-gray-400 shrink-0 hover:text-[#ff9c00] cursor-pointer" />
            </div>

            {/* emailFlyer Button */}
            <button
              id="email-flyer-nav-button"
              onClick={() => setActiveView("mailbox")}
              className={`flex items-center gap-1.5 cursor-pointer hover:text-slate-900 transition-colors h-4 text-[11px] font-bold ${activeView === "mailbox" ? "text-amber-600" : "text-gray-600"}`}
            >
              <Mail className="w-3.5 h-3.5 text-gray-400" />
              <span className="hidden sm:inline">emailFlyer</span>
              {unreadCount > 0 && (
                <span className="bg-rose-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black animate-pulse overflow-hidden">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Passenger Dispatch Router Link */}
            <button
              id="passenger-dispatch-nav-button"
              onClick={() => setActiveView("passenger-detail")}
              className={`flex items-center gap-1.5 cursor-pointer hover:text-slate-900 transition-colors h-4 text-[11px] font-bold ${activeView === "passenger-detail" ? "text-amber-600" : "text-gray-600"} border-l border-gray-200 pl-4`}
            >
              <User className="w-3.5 h-3.5 text-gray-400" />
              <span className="hidden sm:inline">Passenger Dispatch</span>
            </button>

            {/* Language & Currency Selector display */}
            <div className="flex items-center gap-1.5 cursor-pointer hover:text-slate-900 transition-colors border-l border-gray-200 pl-4 h-4 select-none">
              <Globe className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-[11px] font-bold text-gray-600">
                English / USD
              </span>
              <ChevronDown className="w-3 h-3 text-gray-400" />
            </div>

            {/* User Account Login placeholder */}
            <button className="flex items-center gap-1 cursor-pointer hover:text-slate-900 transition-colors border-l border-gray-200 pl-4 h-4 text-gray-605">
              <User className="w-4 h-4 text-gray-400" />
              <ChevronDown className="w-3 h-3 text-gray-400" />
            </button>

            {/* My Bookings Button */}
            <button
              id="shopping-cart-nav-button"
              onClick={() => setActiveView("bookings-list")}
              className="relative flex items-center hover:text-[#ff9c00] text-slate-600 transition-all cursor-pointer border-l border-gray-200 pl-4 h-4"
              title="My Bookings"
            >
              <ClipboardCheck className="w-4 h-4 text-emerald-600 drop-shadow-sm hover:text-[#ff9c00] transition-colors" />
              {bookingsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#ff9c00] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white animate-fadeIn">
                  {bookingsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="grow">{children}</main>

      {/* Premium Footer */}
      <footer className="relative mt-auto border-t border-slate-800 bg-slate-950 text-slate-300 overflow-hidden">
        {/* Decorative top glow line */}
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-amber-500/30 to-transparent" />

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8">

            {/* Column 1 & 2: Brand & Description */}
            <div className="md:col-span-2 md:pr-8">
              {/* Logo Area */}
              <div
                onClick={() => setActiveView("explore")}
                className="group flex cursor-pointer items-stretch gap-2.5 transition-all active:scale-95"
              >
                {/* Dynamic Accent Line - Amber looks good on both light and dark */}
                <div className="h-8 w-1.5 rounded-full bg-linear-to-b from-amber-400 to-amber-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:h-full" />

                {/* Typography */}
                <div className="flex flex-col justify-center -space-y-1 py-0.5">
                  {/* 
      "text-slate-900 dark:text-white" -> Changes automatically if you use standard Tailwind Dark Mode.
      If you don't use the 'dark:' prefix, use 'text-inherit' to inherit from the parent navbar. 
    */}
                  <span className="text-2xl font-black leading-none tracking-tighter text-slate-900 transition-colors duration-300 group-hover:text-amber-500 dark:text-white">
                    OUR
                  </span>

                  <div className="flex items-center gap-1.5">
                    {/* 
        slate-500 is often too dark on black backgrounds, so we use slate-400 in dark mode 
      */}
                    <span className="text-[10px] font-black uppercase leading-none tracking-[0.3em] text-slate-500 dark:text-slate-400">
                      TRIP
                    </span>
                    {/* Expanding line on hover */}
                    <div className="h-px w-3 bg-amber-500 transition-all duration-300 group-hover:w-6" />
                  </div>
                </div>
              </div>
              {/* Description */}
              <p className="max-w-md text-sm leading-relaxed text-slate-400 text-balance">
                Our travel service is a licensed premium tourist agency organizing
                private tailored tour programs, family holiday packages, luxury
                honeymoons, and historical temple circuits across Vietnam, Thailand,
                Cambodia, Bali, and beyond.
              </p>
            </div>

            {/* Column 3: Tour Styles */}
            <div>
              <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
                OUR TRIP Styles
              </h3>
              <ul className="space-y-3 text-sm text-slate-400">
                {[
                  "Classic Historical Excursions",
                  "Ethical Wildlife Sanctuary",
                  "Unwinding Coastal Cruises",
                  "Local Cooking Masterclass",
                ].map((item) => (
                  <li
                    key={item}
                    className="group flex cursor-pointer items-center transition-colors hover:text-amber-400"
                  >
                    <ChevronRight className="mr-2 h-4 w-4 -translate-x-2 text-amber-500 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    <span className="transition-transform group-hover:translate-x-1">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Support & Sandbox (Dev Data) */}
            <div>
              <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
                System Sandbox
              </h3>
              <div className="flex flex-col gap-4">
                {/* Interactive Mailbox Button */}
                <button
                  onClick={() => setActiveView("mailbox")}
                  className="group flex w-full items-center justify-between rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-sm font-medium text-amber-400 transition-all hover:bg-amber-500/15 hover:border-amber-500/40"
                >
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>Simulated Mail Hub</span>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-1 group-hover:opacity-100" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Copyright & Status */}
          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row text-xs text-slate-500">
            <p className="text-balance text-center sm:text-left">
              © 2026 Our Trip Ltd. Simulated Booking Portal and Dynamic Automated
              Mail Notification Engine.
            </p>
            <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-medium text-emerald-400 border border-emerald-500/20">
              <CheckCircle className="h-3.5 w-3.5" />
              Fully operational sandbox
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
