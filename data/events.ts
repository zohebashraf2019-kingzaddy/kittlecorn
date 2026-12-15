/**
 * EVENTS & POP-UPS
 * ------------------------------------------------------------------
 * Add new pop-ups to `scheduledEvents`. Use ISO times with the Pacific offset
 * (-08:00 in winter, -07:00 in summer). Events automatically move to
 * "Past Pop-Ups" once their `end` time passes (America/Los_Angeles), so an
 * expired flyer is never shown as upcoming.
 */

export interface ScheduledEvent {
  id: string;
  name: string;
  /** ISO start, e.g. "2026-12-18T17:00:00-08:00" */
  start: string;
  /** ISO end */
  end: string;
  venue: string;
  address?: string;
  city: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}

export interface PastEvent {
  id: string;
  name: string;
  location: string;
  /** Free-text date shown on the card (leave empty if unknown). */
  when?: string;
  image?: string;
  imageAlt?: string;
}

export const TIMEZONE = "America/Los_Angeles";

export const scheduledEvents: ScheduledEvent[] = [
  {
    id: "old-stonehouse-2026",
    name: "Holiday Market at the Old Stonehouse Nursery",
    start: "2026-12-18T17:00:00-08:00",
    end: "2026-12-18T20:00:00-08:00",
    venue: "Old Stonehouse Nursery",
    address: "1350 Geiger Grade",
    city: "Reno, Nevada",
    description:
      "Grab a drink, a bite to eat, some snacks, and fresh-baked goodies — and shop unique Christmas gifts alongside local vendors.",
    image: "/images/events/old-stonehouse-nursery-2026.webp",
    imageAlt: "Flyer for the December 18, 2026 holiday market at the Old Stonehouse Nursery featuring Kettle King",
  },
  {
    id: "nevada-state-museum-2026",
    name: "Past & Presents Holiday Artisan Fair",
    start: "2026-12-12T10:00:00-08:00",
    end: "2026-12-13T14:00:00-08:00",
    venue: "Nevada State Museum",
    address: "600 N. Carson Street",
    city: "Carson City, Nevada",
    image: "/images/events/nevada-state-museum-artisan-fair-2026.webp",
    imageAlt: "Nevada State Museum Past & Presents Holiday Artisan Fair flyer",
  },
  {
    id: "pinecrest-2026",
    name: "Pinecrest Academy Holiday Craft Fair Extravaganza",
    start: "2026-12-12T09:00:00-08:00",
    end: "2026-12-12T15:00:00-08:00",
    venue: "Pinecrest Academy of Northern Nevada",
    address: "1150 Silent Sparrow Drive",
    city: "Sparks, Nevada",
    image: "/images/events/pinecrest-holiday-craft-fair-2026.webp",
    imageAlt: "Pinecrest Academy Holiday Craft Fair flyer featuring the Kettle King badge",
  },
];

/** Markets and fairs Kettle King has popped up at. */
export const pastEventHighlights: PastEvent[] = [
  { id: "reno-antique-faire", name: "Reno Antique Faire", location: "Reno" },
  {
    id: "punk-rock-flea",
    name: "Reno Punk Rock Flea Market",
    location: "Reno",
    image: "/images/events/reno-punk-rock-flea.webp",
    imageAlt: "Chile Lime kettle corn bag wearing a crown, promoting the Punk Rock Flea Market",
  },
  { id: "north-valleys-hs", name: "North Valleys High School Events", location: "Reno" },
  { id: "great-american-craft-fairs", name: "Great American Craft Fairs", location: "Northern Nevada" },
  {
    id: "fallon-cantaloupe",
    name: "Fallon Cantaloupe Festival",
    location: "Fallon",
    when: "August 28–30",
    image: "/images/events/fallon-cantaloupe-festival.webp",
    imageAlt: "Illustrated Kettle King character in a crown standing in a cantaloupe field",
  },
  { id: "just-a-drop-in", name: "Just A Drop In Farmers Market", location: "Heritage Park, Gardnerville" },
  { id: "carson-city-community-center", name: "Carson City Community Center", location: "Carson City" },
  { id: "local-markets", name: "Local Northern Nevada Market Events", location: "Northern Nevada" },
];

export const eventTypes = [
  "Farmers Market",
  "Festival",
  "Craft Fair",
  "School Event",
  "Fundraiser",
  "Corporate Event",
  "Wedding",
  "Birthday Party",
  "Community Event",
  "Other",
];
