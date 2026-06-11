"use client";
import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import Page from "../components/ExplorePage";
import Detail from "../components/TourDetailPage";
import BookingForm from "../components/BookingPage";
import Flyer from "../components/FlyerPage";
import BookingsList from "../components/BookingsListPage";
import Mailbox from "../components/MailboxPage";
import PassengerDetailPage from "../components/PassengerDetailPage";
import { Tour, Booking, SimulatedEmail } from "../types";
import { tours } from "../data/tours";
import { api } from "../api";

export default function App() {
  console.log("CONNECTED");
  const [activeView, setActiveView] = useState<string>("explore");
  const [selectedTour, setSelectedTour] = useState<Tour>(tours[0]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // States of lists fetched from servers
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [emails, setEmails] = useState<SimulatedEmail[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);

  // Booking Draft configurations passing across stages
  const [bookingDraft, setBookingDraft] = useState<{
    adultsCount: number;
    childrenCount: number;
    startDate: string;
    roomType: "Twin sharing" | "Double" | "Single supplement";
    guideRequired: boolean;
    totalCost: number;
  }>({
    adultsCount: 2,
    childrenCount: 0,
    startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    roomType: "Twin sharing",
    guideRequired: false,
    totalCost: tours[0].pricePerPerson * 2,
  });

  // Pull latest notifications and lists from servers when loaded
  const fetchAllData = async () => {
    try {
      // 1. Fetch current live bookings
      const bookingsData = await api.getBookings();
      setBookings(bookingsData);

      // 2. Fetch notifications
      const emailsData = await api.getEmails();
      setEmails(emailsData);

      // Count unread
      const unread = emailsData.filter((email) => !email.read).length;
      setUnreadCount(unread);
    } catch (e) {
      console.warn(
        "Express server not responsive or starting up, using local state backups.",
        e,
      );
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const handleBookingSuccess = (bookingPayload: {
    booking: Booking;
    email?: SimulatedEmail;
  }) => {
    // Optimistic Update
    setBookings((prev) => [...prev, bookingPayload.booking]);
    if (bookingPayload.email) {
      setEmails((prev) => [...prev, bookingPayload.email as SimulatedEmail]);
      setUnreadCount((prev) => prev + 1);
    }

    setSelectedBooking(bookingPayload.booking);
    // setActiveView('flyer-preview');

    // Sync immediately
    fetchAllData();
  };

  const handleSelectTour = (tour: Tour) => {
    setSelectedTour(tour);
  };

  const handleProceedToBooking = (draft: typeof bookingDraft) => {
    setBookingDraft(draft);
    setActiveView("booking-form");
  };

  const handleSelectBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setActiveView("flyer-preview");
  };

  return (
    <Layout
      activeView={activeView}
      setActiveView={setActiveView}
      unreadCount={unreadCount}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      bookingsCount={bookings.length}
    >
      <div className="animate-fadeIn duration-500">
        {activeView === "explore" && (
          <Page
            onSelectTour={handleSelectTour}
            setActiveView={setActiveView}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {activeView === "tour-detail" && (
          <Detail
            tour={selectedTour}
            setActiveView={setActiveView}
            onProceedToBooking={handleProceedToBooking}
          />
        )}

        {activeView === "booking-form" && (
          <BookingForm
            tour={selectedTour}
            bookingDraft={bookingDraft}
            setActiveView={setActiveView}
            onBookingSuccess={handleBookingSuccess}
          />
        )}

        {activeView === "flyer-preview" && selectedBooking && (
          <Flyer booking={selectedBooking} setActiveView={setActiveView} />
        )}

        {activeView === "bookings-list" && (
          <BookingsList
            bookings={bookings}
            onSelectBooking={handleSelectBooking}
            setActiveView={setActiveView}
            onRefresh={fetchAllData}
          />
        )}

        {activeView === "mailbox" && (
          <Mailbox
            emails={emails}
            unreadCount={unreadCount}
            onRefresh={fetchAllData}
            setActiveView={setActiveView}
          />
        )}

        {activeView === "passenger-detail" && (
          <PassengerDetailPage
            onBackToExplore={() => setActiveView("explore")}
            setActiveView={setActiveView}
            tour={selectedTour}
            bookingDraft={bookingDraft}
          />
        )}
      </div>
    </Layout>
  );
}
