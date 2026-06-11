/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals: ("B" | "L" | "D")[]; // Breakfast, Lunch, Dinner
  location: string;
  image?: string;
}

export interface Tour {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  durationDays: number;
  pricePerPerson: number;
  discountPrice?: number;
  destinationCountry: string;
  citiesCovered: string[];
  travelStyle: "Classic" | "Adventure" | "Luxury" | "Family" | "Cultural";
  difficulty: "Easy" | "Moderate" | "Strenuous";
  mainImage: string;
  whatsIncluded: string[];
  whatsExcluded: string[];
  itinerary: ItineraryDay[];
  rating: number;
  reviewsCount: number;
}

export interface Traveler {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  passportNumber: string;
  nationality: string;
  gender: "Male" | "Female" | "Other";
  age: number;
}

export interface Booking {
  id: string;
  tourId: string;
  tourTitle: string;
  tourTagline?: string;
  tourCode: string;
  mainImage: string;
  bookingRef: string;
  pricePerPerson: number;
  startDate: string;
  endDate: string;
  adultsCount: number;
  childrenCount: number;
  roomType: "Twin sharing" | "Double" | "Single supplement";
  guideRequired: boolean;
  specialRequests?: string;
  traveler: Traveler;
  totalCost: number;
  baseCost?: number;
  guideCost?: number;
  durationDays?: number;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
  createdAt: string;
  aiFlyerDescription?: string;
  aiTravelerTips?: string;
  itinerary?: ItineraryDay[];
  whatsIncluded?: string[];
  citiesCovered?: string[];
  destinationCountry?: string;
}

export interface SimulatedEmail {
  id: string;
  bookingId: string;
  toEmail: string;
  subject: string;
  bodyHtml: string;
  sentAt: string;
  read: boolean;
  type: "invoice" | "flyer" | "welcome";
  tourCode: string;
}

export interface SMTPConfig {
  host: string;
  port: number;
  secure: boolean;
  senderName: string;
  senderEmail: string;
  username?: string;
  password?: string;
}
