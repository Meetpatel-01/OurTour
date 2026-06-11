import React, { useState, useMemo, useRef } from "react";
import {
  Search,
  Calendar,
  MapPin,
  DollarSign,
  Star,
  Sliders,
  ChevronRight,
  ChevronLeft,
  Mic,
  Navigation,
  Heart,
} from "lucide-react";
import { tours } from "../data/tours";
import { Tour } from "../types";

interface PageProps {
  onSelectTour: (tour: Tour) => void;
  setActiveView: (view: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Page({
  onSelectTour,
  setActiveView,
  searchQuery,
  setSearchQuery,
}: PageProps) {
  // Main Search and filter states
  const [selectedSubCountry, setSelectedSubCountry] = useState("All");
  const [selectedStyle, setSelectedStyle] = useState("All");
  const [maxPrice, setMaxPrice] = useState(1500);

  // References for horizontal scrolls
  const bannerScrollRef = useRef<HTMLDivElement>(null);
  const citiesScrollRef = useRef<HTMLDivElement>(null);

  // 1. Hero banners data from the top of the screenshot page
  const heroBanners = [
    {
      id: "th-amazing-kingdom",
      title: "BANGKOK",
      sub: "Discover Thailand's Capital",
      desc: "A city full of flavors, temples, and unforgettable moments.",
      img: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80",
      targetTourId: "th-amazing-kingdom",
    },
    {
      id: "id-bali-temple",
      title: "BALI",
      sub: "Discover Island Serenity",
      desc: "Tropical vibes, hidden beaches, and unforgettable sunsets.",
      img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
      targetTourId: "id-bali-temple",
    },
    {
      id: "au-sydney-premium",
      title: "SYDNEY",
      sub: "Explore Iconic Australia",
      desc: "Experience world-famous landmarks and beaches.",
      img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80",
      targetTourId: "", // We will handle this with a premium custom mock dynamic tour!
    },
    {
      id: "my-langkawi-paradise",
      title: "LANGKAWI",
      sub: "Sail Blue Archipelagos",
      desc: "Scenic cable car, wild mangroves, and pristine tax-free shores.",
      img: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=1200&q=80",
      targetTourId: "my-langkawi-custom",
    },
  ];

  // 2. Best Cities to Visit filters list
  const subCountries = [
    "All",
    "Malaysia",
    "Thailand",
    "Indonesia",
    "Singapore",
    "United Arab Emirates",
    "Australia",
    "Spain",
    "Sweden",
    "Japan",
    "South Korea",
    "France",
  ];

  // 3. Best Cities data
  const bestCities = [
    {
      id: "langkawi",
      city: "Langkawi",
      country: "Malaysia",
      img: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Langkawi",
    },
    {
      id: "kl",
      city: "KuaSla Lumpur",
      country: "Malaysia",
      img: "https://images.unsplash.com/photo-1596422846543-75c6fc18a523?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Kuala Lumpur",
    },
    {
      id: "genting",
      city: "Genting Highlands",
      country: "Malaysia",
      img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Genting Highlands",
    },
    {
      id: "bangkok",
      city: "Bangkok",
      country: "Thailand",
      img: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Bangkok",
    },
    {
      id: "phuket",
      city: "Phuket",
      country: "Thailand",
      img: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Phuket",
    },
    {
      id: "chiangmai",
      city: "Chiang Mai",
      country: "Thailand",
      img: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Chiang Mai",
    },
    {
      id: "singapore",
      city: "Singapore",
      country: "Singapore",
      img: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Singapore",
    },
    {
      id: "dubai",
      city: "Dubai",
      country: "United Arab Emirates",
      img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Dubai",
    },
    {
      id: "sydney",
      city: "Sydney",
      country: "Australia",
      img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Sydney",
    },
    {
      id: "barcelona",
      city: "Barcelona",
      country: "Spain",
      img: "https://images.unsplash.com/photo-1583422409516-2895a77efedd?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Barcelona",
    },
    {
      id: "stockholm",
      city: "Stockholm",
      country: "Sweden",
      img: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Stockholm",
    },
    {
      id: "tokyo",
      city: "Tokyo",
      country: "Japan",
      img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Tokyo",
    },
    {
      id: "seoul",
      city: "Seoul",
      country: "South Korea",
      img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Seoul",
    },
    {
      id: "paris",
      city: "Paris",
      country: "France",
      img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=500&q=80",
      label: "Things to do in Paris",
    },
  ];

  // 4. Langkawi activities data from screenshot
  const langkawiActivities = [
    {
      id: "lgk-crocodile",
      title: "Crocodile Adventureland in Langkawi",
      category: "Zoo, Aquarium & Nature",
      price: 15.5,
      discountPrice: 12.99,
      rating: 4.8,
      reviewsCount: 10,
      img: "https://images.unsplash.com/photo-1604608684575-0497c3a5270c?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: "lgk-mangrove",
      title: "Langkawi Mangrove Tour",
      category: "Boat Tours",
      price: 7.67,
      rating: 4.9,
      reviewsCount: 14,
      img: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: "lgk-fullday",
      title: "Full Day Langkawi Island Tour",
      category: "Sightseeing Tours",
      price: 24.0,
      rating: 4.7,
      reviewsCount: 8,
      img: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: "lgk-cablecar",
      title: "Langkawi Cable Car Tickets",
      category: "Cable Car Tours",
      price: 38.34,
      rating: 4.9,
      reviewsCount: 22,
      img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=500&q=80",
    },
  ];

  // 5. Kuala Lumpur activities data from screenshot
  const klActivities = [
    {
      id: "kl-birdpark",
      title: "KL Bird Park Admission Ticket with Shuttle Option",
      category: "Day Trip",
      price: 18.5,
      rating: 4.8,
      reviewsCount: 45,
      img: "https://images.unsplash.com/photo-1552728089-57bdde30ebd3?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: "kl-sunway",
      title: "Sunway Lagoon Theme Park Multi-Zone Ticket",
      category: "Day Trip",
      price: 45.0,
      rating: 4.9,
      reviewsCount: 120,
      img: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: "kl-tower",
      title: "KL Tower Observation Deck Ticket",
      category: "Day Trip",
      price: 12.0,
      rating: 4.7,
      reviewsCount: 78,
      img: "https://images.unsplash.com/photo-1555215695-3004980adbad?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: "kl-aquaria",
      title: "Aquaria KLCC Oceanarium Experience",
      category: "Day Trip",
      price: 22.0,
      rating: 4.9,
      reviewsCount: 195,
      img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=500&q=80",
    },
  ];

  // Filters static list
  const filteredCities = useMemo(() => {
    if (selectedSubCountry === "All") {
      return bestCities.slice(0, 6); // Show top 6 to match default screenshot
    }
    return bestCities.filter(
      (c) => c.country.toLowerCase() === selectedSubCountry.toLowerCase(),
    );
  }, [selectedSubCountry]);

  const filteredTours = useMemo(() => {
    if (!searchQuery.trim()) return tours;
    const query = searchQuery.toLowerCase().trim();
    return tours.filter(
      (tour) =>
        tour.title.toLowerCase().includes(query) ||
        tour.destinationCountry.toLowerCase().includes(query) ||
        tour.tagline.toLowerCase().includes(query) ||
        tour.citiesCovered.some((city) => city.toLowerCase().includes(query)) ||
        tour.travelStyle.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  const filteredLangkawiActivities = useMemo(() => {
    if (!searchQuery.trim()) return langkawiActivities;
    const query = searchQuery.toLowerCase().trim();
    return langkawiActivities.filter(
      (act) =>
        act.title.toLowerCase().includes(query) ||
        act.category.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  const filteredKlActivities = useMemo(() => {
    if (!searchQuery.trim()) return klActivities;
    const query = searchQuery.toLowerCase().trim();
    return klActivities.filter(
      (act) =>
        act.title.toLowerCase().includes(query) ||
        act.category.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  // Handle Carousel Scroll Animations
  const scrollContainer = (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: "left" | "right",
  ) => {
    if (ref.current) {
      const scrollAmount = direction === "left" ? -350 : 350;
      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Dynamically load any clicked banner/activity as a perfectly valid Tour model!
  const triggerSelectDynamicTour = (
    name: string,
    price: number,
    image: string,
    country: string,
    category: string,
  ) => {
    // Check if the activity references an existing primary package first for perfect integration
    const matchesPackage = tours.find(
      (t) =>
        t.title.toLowerCase().includes(name.toLowerCase()) ||
        (t.destinationCountry.toLowerCase() === country.toLowerCase() &&
          name.length > 15),
    );

    if (matchesPackage && name.length > 25) {
      onSelectTour(matchesPackage);
      setActiveView("tour-detail");
      return;
    }

    const dynamicTour: Tour = {
      id: `dynamic-${name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
      code: `TGA-${country.slice(0, 2).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      title: name,
      tagline: `Highly-recommended activity experience in ${country}`,
      description: `Embark on an iconic sightseeing, leisure or family excursion: "${name}". Curated specially by local guides from Our Trip to save you time and maximize your vacation pleasure. Highly suitable for all age ranges, featuring fast-track skip-the-line QR codes.`,
      durationDays: 1,
      pricePerPerson: price,
      discountPrice: price > 15 ? Math.round(price * 0.9) : undefined,
      destinationCountry: country,
      citiesCovered: [country === "Malaysia" ? "Langkawi" : "Kuala Lumpur"],
      travelStyle:
        category.includes("Nature") || category.includes("Boat")
          ? "Classic"
          : "Family",
      difficulty: "Easy",
      mainImage: image,
      whatsIncluded: [
        "Guaranteed instant QR-code entry pass on your phone",
        "Professional english-speaking activity host and security briefing",
        "Full health and safety gear coverage & guidelines packet",
        "Simulated dynamic confirmation invoice and PDF flyer",
      ],
      whatsExcluded: [
        "Personal hotel shuttle pickup and drop-off solutions",
        "Optional meal plan upgrades & bottled mineral water",
        "Gifts, tips, and souvenirs at local counters",
      ],
      itinerary: [
        {
          day: 1,
          title: `Full Session: ${name}`,
          description: `Present your customized PDF confirmation voucher on your phone to the staff at the entrance. Enter the complex, listen to the warm onboarding instructions from our representative, and spend an unforgettable day tracking local gems.`,
          meals: ["L"],
          location: country === "Malaysia" ? "Langkawi" : "Kuala Lumpur",
        },
      ],
      rating: 4.8,
      reviewsCount: 35,
    };

    onSelectTour(dynamicTour);
    setActiveView("tour-detail");
  };

  // Link pre-defined tours directly of course!
  const triggerLaunchBuiltInTour = (
    tourId: string,
    fallbackCountry: string = "Thailand",
  ) => {
    const found = tours.find((t) => t.id === tourId);
    if (found) {
      onSelectTour(found);
      setActiveView("tour-detail");
    } else {
      // Create custom tailored tour for the country or city requested
      triggerSelectDynamicTour(
        tourId.toUpperCase().includes("SYDNEY")
          ? "Iconic Sydney Opera & Blue Mountains Odyssey"
          : `Splendid ${tourId.toUpperCase()} Highlights Tour`,
        tourId.toUpperCase().includes("SYDNEY") ? 590 : 750,
        tourId.toUpperCase().includes("SYDNEY")
          ? "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80"
          : "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
        tourId.toUpperCase().includes("SYDNEY") ? "Australia" : fallbackCountry,
        "Classic",
      );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#fcfdfe]">
      {/* Dynamic Search Active feedback bar */}
      {searchQuery && (
        <div className="bg-amber-50/80 border-b border-amber-100/80 py-3.5 px-4 sm:px-6 lg:px-8 text-slate-900 transition-all select-none z-10 shrink-0">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-[#ff9c00] shrink-0" />
              <span className="text-xs sm:text-sm font-medium">
                Showing search results for{" "}
                <strong className="text-slate-950 font-black">
                  "{searchQuery}"
                </strong>
              </span>
              <span className="text-[10px] bg-slate-900 text-white font-mono px-1.5 py-0.5 rounded font-bold uppercase shrink-0">
                {filteredTours.length +
                  filteredLangkawiActivities.length +
                  filteredKlActivities.length}{" "}
                matches
              </span>
            </div>
            <button
              onClick={() => setSearchQuery("")}
              className="text-xs font-black text-[#ff9c00] hover:text-[#e08900] underline uppercase tracking-wider cursor-pointer bg-transparent border-0 py-1"
            >
              Clear Search
            </button>
          </div>
        </div>
      )}

      {/* Dynamic Search Empty State */}
      {searchQuery &&
        filteredTours.length === 0 &&
        filteredLangkawiActivities.length === 0 &&
        filteredKlActivities.length === 0 && (
          <div className="max-w-xl mx-auto my-12 p-8 text-center bg-white rounded-3xl border border-gray-200 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center mx-auto mb-4 text-[#ff9c00]">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-black text-slate-900 mb-1">
              No matches found
            </h3>
            <p className="text-xs text-gray-400 mb-5 leading-relaxed">
              We couldn't find any packages, cities, or activities matching
              search term "{searchQuery}". Try exploring our top destinations or
              type a different keyword.
            </p>
            <button
              onClick={() => setSearchQuery("")}
              className="bg-slate-950 hover:bg-[#ff9c00] hover:text-white text-white font-black text-[11px] tracking-wider uppercase py-2.5 px-6 rounded-xl transition-colors shrink-0 cursor-pointer"
            >
              Reset Search Query
            </button>
          </div>
        )}

      {/* SECTION 1: Screenshot Horizontal Featured Banner Carousel */}
      {!searchQuery && (
        <section className="relative py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col">
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                Best Featured Packages
              </h2>
            </div>
            {/* Scroll controllers style matched to screenshot */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => scrollContainer(bannerScrollRef, "left")}
                className="w-8 h-8 rounded-full border border-gray-250 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollContainer(bannerScrollRef, "right")}
                className="w-8 h-8 rounded-full border border-gray-250 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Banners Grid scroll track */}
          <div
            ref={bannerScrollRef}
            className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x"
            style={{ scrollbarWidth: "none" }}
          >
            {heroBanners.map((banner) => (
              <div
                key={banner.id}
                className="min-w-[85vw] sm:min-w-[45vw] md:min-w-[32%] shrink-0 aspect-16/10 relative rounded-2xl overflow-hidden group shadow-md snap-start transition-all hover:shadow-xl border border-slate-100"
              >
                {/* Background Cover image */}
                <img
                  src={banner.img}
                  alt={banner.title}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                {/* Slate Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-900/40 to-transparent"></div>

                {/* Text contents aligned bottom/middle */}
                <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end text-white z-10">
                  <h3 className="text-xl sm:text-2xl font-black tracking-wider uppercase text-white mb-0.5">
                    {banner.title}
                  </h3>
                  <p className="text-xs font-bold text-[#ff9c00] mb-1 tracking-wide">
                    {banner.sub}
                  </p>
                  <p className="text-[11px] text-slate-200 line-clamp-2 max-w-sm font-medium mb-4 leading-relaxed">
                    {banner.desc}
                  </p>

                  {/* Book now white-yellow accent pill button from screenshot */}
                  <button
                    onClick={() =>
                      triggerLaunchBuiltInTour(
                        banner.targetTourId || banner.title.toLowerCase(),
                      )
                    }
                    className="bg-white hover:bg-[#ff9c00] hover:text-white text-slate-950 font-black text-[10px] tracking-wider uppercase py-2.5 px-5 rounded-lg w-fit transition-colors duration-200 cursor-pointer"
                  >
                    BOOK NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 2: "Best Cities to Visit" with sub filters */}
      {!searchQuery && (
        <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <div className="flex flex-col mb-4">
            <h2 className="text-lg sm:text-xl font-black text-slate-950 tracking-tight">
              Best Cities to Visit
            </h2>
          </div>

          {/* Sub Country Navigation buttons from screenshot */}
          <div className="flex flex-wrap items-center gap-1.5 mb-6 border-b border-gray-100 pb-4 overflow-x-auto">
            {subCountries.map((country) => (
              <button
                key={country}
                onClick={() => setSelectedSubCountry(country)}
                className={`px-3 py-1.5 text-xs font-bold rounded-full border transition-all cursor-pointer whitespace-nowrap ${
                  selectedSubCountry === country
                    ? "bg-slate-900 text-white border-slate-900 font-extrabold shadow-sm"
                    : "bg-white text-gray-550 border-gray-250/70 hover:bg-slate-50"
                }`}
              >
                {country}
              </button>
            ))}
          </div>

          {/* Cities displaying in grid */}
          {filteredCities.length === 0 ? (
            <div className="bg-slate-50 border border-slate-150 rounded-xl p-8 text-center text-xs font-medium text-slate-400">
              No specific cities pre-registered for {selectedSubCountry}. Our
              active helpline is ready to craft a customizable itinerary for
              you.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
              {filteredCities.map((city) => (
                <div
                  key={city.id}
                  onClick={() =>
                    triggerLaunchBuiltInTour(city.id, city.country)
                  }
                  className="group relative aspect-3/4 bg-slate-900 rounded-xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 border border-slate-100"
                >
                  <img
                    src={city.img}
                    alt={city.city}
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-slate-950 to-transparent"></div>

                  {/* Micro Content Overlay matching screenshot */}
                  <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col justify-end text-white text-left z-10">
                    <p className="text-[10px] font-black tracking-tight leading-snug group-hover:text-[#ff9c00] transition-colors">
                      {city.label}
                    </p>
                    <p className="text-[9px] text-slate-300 font-semibold uppercase tracking-wider">
                      {city.country}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* SECTION 3: "Best Activities in Langkawi" */}
      {(!searchQuery || filteredLangkawiActivities.length > 0) && (
        <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full bg-slate-50/40 rounded-3xl mt-2 border border-slate-100">
          <div className="flex flex-col mb-5">
            <h2 className="text-lg sm:text-xl font-black text-slate-950 tracking-tight">
              Best Activities in Langkawi
            </h2>
          </div>

          {/* Grid cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {filteredLangkawiActivities.map((act) => (
              <div
                key={act.id}
                onClick={() =>
                  triggerSelectDynamicTour(
                    act.title,
                    act.price,
                    act.img,
                    "Malaysia",
                    act.category,
                  )
                }
                className="bg-white rounded-xl overflow-hidden border border-gray-150/80 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group cursor-pointer flex flex-col h-full"
              >
                <div className="relative aspect-4/3 bg-slate-100 w-full overflow-hidden shrink-0">
                  <img
                    src={act.img}
                    alt={act.title}
                    className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <button className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/80 hover:bg-white backdrop-blur-sm shadow-sm text-slate-400 hover:text-rose-500 transition-colors">
                    <Heart className="w-3.5 h-3.5 -current" />
                  </button>
                  <span className="absolute bottom-2.5 left-2.5 bg-slate-900/80 backdrop-blur-sm text-white font-extrabold text-[9px] uppercase tracking-wider py-1 px-2 rounded-lg">
                    {act.category}
                  </span>
                </div>

                <div className="p-3.5 flex flex-col justify-between grow text-left">
                  <div>
                    <h3 className="text-xs font-black text-slate-900 leading-snug tracking-tight mb-2 group-hover:text-[#ff9c00] transition-colors line-clamp-2 h-8">
                      {act.title}
                    </h3>

                    {/* Rating element from screenshot */}
                    <div className="flex items-center gap-1 text-[11px] text-gray-500 mb-4 h-4 font-bold font-sans">
                      <div className="flex items-center text-[#ff9c00]">
                        <Star className="w-3 h-3 -current text-[#ff9c00]" />
                      </div>
                      <span className="text-slate-800">{act.rating}</span>
                      <span className="text-gray-400">
                        ({act.reviewsCount} Reviews)
                      </span>
                    </div>
                  </div>

                  {/* Price Display */}
                  <div className="border-t border-gray-100 pt-2.5 mt-auto flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase font-bold text-gray-400">
                        price
                      </span>
                      <span className="text-xs font-extrabold text-[#0a439b] font-mono">
                        ${act.price.toFixed(2)}{" "}
                        <span className="text-[9px] font-bold text-gray-400">
                          USD
                        </span>
                      </span>
                    </div>
                    <span className="text-[9px] font-black text-[#ff9c00] uppercase tracking-wider border border-[#ff9c00]/30 px-1.5 py-0.5 rounded bg-[#ff9c00]/5 text-center">
                      Book tickets
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 4: "Best Activities in Kuala Lumpur" */}
      {(!searchQuery || filteredKlActivities.length > 0) && (
        <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mt-2">
          <div className="flex flex-col mb-5">
            <h2 className="text-lg sm:text-xl font-black text-slate-950 tracking-tight">
              Best Activities in Kuala Lumpur
            </h2>
          </div>

          {/* Grid cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {filteredKlActivities.map((act) => (
              <div
                key={act.id}
                onClick={() =>
                  triggerSelectDynamicTour(
                    act.title,
                    act.price,
                    act.img,
                    "Malaysia",
                    act.category,
                  )
                }
                className="bg-white rounded-xl overflow-hidden border border-gray-150/80 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group cursor-pointer flex flex-col h-full"
              >
                <div className="relative aspect-4/3 bg-slate-100 w-full overflow-hidden shrink-0">
                  <img
                    src={act.img}
                    alt={act.title}
                    className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <button className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/80 hover:bg-white backdrop-blur-sm shadow-sm text-slate-400 hover:text-rose-500 transition-colors">
                    <Heart className="w-3.5 h-3.5 -current" />
                  </button>
                  <span className="absolute bottom-2.5 left-2.5 bg-slate-900/80 backdrop-blur-sm text-white font-extrabold text-[9px] uppercase tracking-wider py-1 px-2 rounded-lg">
                    {act.category}
                  </span>
                </div>

                <div className="p-3.5 flex flex-col justify-between grow text-left">
                  <div>
                    <h3 className="text-xs font-black text-slate-900 leading-snug tracking-tight mb-2 group-hover:text-[#ff9c00] transition-colors line-clamp-2 h-8">
                      {act.title}
                    </h3>

                    {/* Rating element from screenshot */}
                    <div className="flex items-center gap-1 text-[11px] text-gray-500 mb-4 h-4 font-bold font-sans">
                      <div className="flex items-center text-[#ff9c00]">
                        <Star className="w-3 h-3 -current text-[#ff9c00]" />
                      </div>
                      <span className="text-slate-800">{act.rating}</span>
                      <span className="text-gray-400">
                        ({act.reviewsCount} Reviews)
                      </span>
                    </div>
                  </div>

                  {/* Price Display */}
                  <div className="border-t border-gray-100 pt-2.5 mt-auto flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase font-bold text-gray-400">
                        price
                      </span>
                      <span className="text-xs font-extrabold text-[#0a439b] font-mono">
                        ${act.price.toFixed(2)}{" "}
                        <span className="text-[9px] font-bold text-gray-400">
                          USD
                        </span>
                      </span>
                    </div>
                    <span className="text-[9px] font-black text-[#ff9c00] uppercase tracking-wider border border-[#ff9c00]/30 px-1.5 py-0.5 rounded bg-[#ff9c00]/5 text-center">
                      Book tickets
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 5: Universal Attractions Catalogue at the bottom */}
      {(!searchQuery || filteredTours.length > 0) && (
        <section
          className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-gray-100"
          id="tour-catalogue"
        >
          <div className="text-center md:text-left mb-10">
            <h2 className="text-2xl font-black text-slate-950 tracking-tight">
              Full Multi-Day Tour Itineraries
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTours.map((tour) => {
              const hasDiscount = !!tour.discountPrice;
              const finalPrice = tour.discountPrice || tour.pricePerPerson;

              return (
                <div
                  key={tour.id}
                  onClick={() => {
                    onSelectTour(tour);
                    setActiveView("tour-detail");
                  }}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200/60 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer flex flex-col h-full"
                >
                  {/* Image */}
                  <div className="relative aspect-4/3 bg-slate-100 overflow-hidden shrink-0">
                    <img
                      src={tour.mainImage}
                      alt={tour.title}
                      className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 bg-[#101c30]/90 backdrop-blur-sm text-white font-extrabold text-[9px] uppercase tracking-wider py-1 px-2.5 rounded-md flex items-center gap-1 shadow-sm">
                      <MapPin className="w-2.5 h-2.5 text-[#ff9c00]" />{" "}
                      {tour.destinationCountry}
                    </span>
                    <span className="absolute top-3 right-3 bg-[#ff9c00] text-slate-950 font-black text-[9px] uppercase tracking-widest py-1 px-2.5 rounded-md shadow-sm">
                      {tour.travelStyle}
                    </span>
                    <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm py-1 px-2.5 rounded-lg shadow-sm border border-gray-50 text-[10px] font-black text-slate-900 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#ff9c00]" />{" "}
                      {tour.durationDays}D /{" "}
                      {Math.max(0, tour.durationDays - 1)}N Tour
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 flex flex-col justify-between grow text-left">
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold mb-1.5 tracking-wide font-mono">
                        <span>Code: {tour.code}</span>
                        <div className="flex items-center gap-0.5 text-[#ff9c00]">
                          <Star className="w-3 h-3 -current text-[#ff9c00]" />
                          <span className="text-slate-800">{tour.rating}</span>
                        </div>
                      </div>

                      <h3 className="text-sm font-black text-slate-900 group-hover:text-[#ff9c00] transition-colors leading-snug line-clamp-1 mb-1">
                        {tour.title}
                      </h3>
                      <p className="text-xs text-gray-400 font-medium mb-3 line-clamp-2 h-8 leading-snug">
                        {tour.tagline}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {tour.citiesCovered.slice(0, 3).map((city) => (
                          <span
                            key={city}
                            className="bg-gray-50 border border-gray-100 text-[9px] text-slate-500 font-extrabold py-0.5 px-1.5 rounded"
                          >
                            {city}
                          </span>
                        ))}
                        {tour.citiesCovered.length > 3 && (
                          <span className="bg-gray-50 border border-gray-110 text-[9px] text-slate-400 font-extrabold py-0.5 px-1.5 rounded">
                            +{tour.citiesCovered.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Pricing Footer */}
                    <div className="border-t border-gray-50 pt-3 flex items-center justify-between">
                      <div>
                        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">
                          Per Traveler
                        </p>
                        <div className="flex items-baseline gap-1.5">
                          {hasDiscount && (
                            <span className="text-xs text-gray-400 line-through font-bold font-mono">
                              ${tour.pricePerPerson}
                            </span>
                          )}
                          <span className="text-base font-black text-[#ff9c00] font-mono leading-none">
                            ${finalPrice}
                          </span>
                          <span className="text-[9px] text-gray-400 font-bold">
                            USD
                          </span>
                        </div>
                      </div>

                      <span className="bg-[#101c30] group-hover:bg-[#ff9c00] text-white group-hover:text-slate-950 font-black text-[10px] py-1.5 px-3.5 rounded-lg transition-colors duration-250 flex items-center gap-0.5 leading-none shadow-sm">
                        Detail <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
