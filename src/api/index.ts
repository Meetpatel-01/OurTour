/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Tour, Booking, SimulatedEmail } from "../types";

/**
 * Clean, centralized service for handling all backend API communications.
 * Avoids direct fetches inside React components.
 */
class ApiService {
  private async request<T>(url: string, options?: RequestInit): Promise<T> {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${res.status}`);
    }

    return res.json() as Promise<T>;
  }

  /**
   * Fetch all list elements of active Asiatic tours
   */
  async getTours(): Promise<Tour[]> {
    return this.request<Tour[]>("/api/tours");
  }

  /**
   * Fetch all registered bookings
   */
  async getBookings(): Promise<Booking[]> {
    return this.request<Booking[]>("/api/bookings");
  }

  /**
   * Save a new tour booking and trigger automated journey flyer generation
   */
  async createBooking(
    booking: Partial<Booking>,
  ): Promise<{ booking: Booking; email: SimulatedEmail; emailSent: boolean }> {
    return this.request<{
      booking: Booking;
      email: SimulatedEmail;
      emailSent: boolean;
    }>("/api/bookings", {
      method: "POST",
      body: JSON.stringify(booking),
    });
  }

  /**
   * Delete a physical booking from persistent database and purge inbox records
   */
  async deleteBooking(
    id: string,
  ): Promise<{ success: boolean; message: string }> {
    return this.request<{ success: boolean; message: string }>(
      `/api/bookings/${id}`,
      {
        method: "DELETE",
      },
    );
  }

  /**
   * Fetch all dispatched or simulated email notifications
   */
  async getEmails(): Promise<SimulatedEmail[]> {
    return this.request<SimulatedEmail[]>("/api/emails");
  }

  /**
   * Purge a specific email communication from the mailbox records
   */
  async deleteEmail(
    id: string,
  ): Promise<{ success: boolean; message: string }> {
    return this.request<{ success: boolean; message: string }>(
      `/api/emails/${id}`,
      {
        method: "DELETE",
      },
    );
  }

  /**
   * Send a manual verification email via custom Nodemailer integrations
   */
  async sendEmail(payload: {
    toEmail: string;
    subject: string;
    bodyHtml: string;
    bookingId?: string;
    type?: string;
    tourCode?: string;
  }): Promise<SimulatedEmail & { emailSent: boolean }> {
    return this.request<SimulatedEmail & { emailSent: boolean }>(
      "/api/send-email",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    );
  }

  /**
   * Dispatch a travel itinerary flyer to custom recipients
   */
  async sendFlyer(
    bookingId: string,
    recipientEmail?: string,
  ): Promise<{ success: boolean; email: SimulatedEmail; emailSent: boolean }> {
    return this.request<{
      success: boolean;
      email: SimulatedEmail;
      emailSent: boolean;
    }>(`/api/bookings/${bookingId}/send-flyer`, {
      method: "POST",
      body: JSON.stringify({ recipientEmail }),
    });
  }
}

export const api = new ApiService();
