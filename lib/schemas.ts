import { z } from "zod";

/** Shared validation used by the forms (client) AND the API routes (server). */

const phone = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone number")
  .max(25)
  .regex(/^[0-9+().\-\s]+$/, "Please enter a valid phone number");

const optionalText = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

/** Anti-spam fields present on every form. */
export const spamFields = {
  website: z.string().max(0).optional().or(z.literal("")), // honeypot — must stay empty
  startedAt: z.number().optional(), // form render timestamp
  idempotencyKey: z.string().max(64).optional(),
};

export const orderTypes = [
  "Individual Order",
  "Custom Popcorn Mix",
  "Gift Box",
  "Bulk Order",
  "Birthday Party",
  "Wedding",
  "Corporate Event",
  "Fundraiser",
  "Other",
] as const;

export const fulfillmentOptions = [
  "Local Pickup",
  "Pickup at an Upcoming Event",
  "Request Delivery Availability",
] as const;

export const contactMethods = ["Phone Call", "Text Message", "Email"] as const;

const mixPart = z.object({ flavorId: z.string().max(60), pct: z.number().min(0).max(100) });

export const bagItemSchema = z.discriminatedUnion("kind", [
  z.object({ id: z.string().max(60), kind: z.literal("flavor"), flavorId: z.string().max(60), qty: z.number().int().min(1).max(99) }),
  z.object({
    id: z.string().max(60),
    kind: z.literal("mix"),
    experience: z.enum(["single", "mix", "bundle", "surprise"]),
    name: z.string().max(60),
    parts: z.array(mixPart).min(1).max(4),
    sizeId: z.string().max(40),
    qty: z.number().int().min(1).max(99),
    sweetness: z.string().max(30).optional(),
    spice: z.string().max(30).optional(),
    seasoning: z.string().max(30).optional(),
    packaging: z.string().max(60),
    labelColor: z.enum(["red", "gold", "black", "pink", "blue", "green"]),
    notes: z.string().max(600).optional(),
  }),
  z.object({
    id: z.string().max(60),
    kind: z.literal("giftbox"),
    promoId: z.string().max(60),
    flavorIds: z.array(z.string().max(60)).length(3),
    recipient: z.string().max(80).optional(),
    message: z.string().max(300).optional(),
    pickupDate: z.string().max(20).optional(),
    qty: z.number().int().min(1).max(99),
    unitPrice: z.number().min(0).max(1000),
  }),
]);

export const orderInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(80),
  phone,
  email: z.email("Please enter a valid email address").max(120),
  contactMethod: z.enum(contactMethods),
  city: z.string().trim().min(2, "Which city are you in?").max(60),
  pickupDate: optionalText(20),
  pickupTime: optionalText(20),
  eventDate: optionalText(20),
  orderType: z.enum(orderTypes),
  fulfillment: z.enum(fulfillmentOptions),
  instructions: optionalText(1500),
  items: z.array(bagItemSchema).max(50),
  ...spamFields,
});
export type OrderInquiry = z.infer<typeof orderInquirySchema>;

export const fundraiserSchema = z.object({
  organization: z.string().trim().min(2, "Organization name is required").max(120),
  contactName: z.string().trim().min(2, "Contact person is required").max(80),
  email: z.email("Please enter a valid email address").max(120),
  phone,
  orgType: z.string().trim().min(2, "Choose an organization type").max(60),
  participants: optionalText(10),
  goal: optionalText(40),
  startDate: optionalText(20),
  endDate: optionalText(20),
  details: optionalText(1500),
  ...spamFields,
});
export type FundraiserInquiry = z.infer<typeof fundraiserSchema>;

export const eventInquirySchema = z.object({
  eventName: z.string().trim().min(2, "Event name is required").max(120),
  eventType: z.string().trim().min(2, "Choose an event type").max(60),
  location: z.string().trim().min(2, "Event location is required").max(160),
  eventDate: z.string().trim().min(4, "Event date is required").max(20),
  startTime: optionalText(20),
  endTime: optionalText(20),
  attendance: optionalText(20),
  contactName: z.string().trim().min(2, "Contact name is required").max(80),
  phone,
  email: z.email("Please enter a valid email address").max(120),
  details: optionalText(1500),
  ...spamFields,
});
export type EventInquiry = z.infer<typeof eventInquirySchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.email("Please enter a valid email address").max(120),
  phone: z.string().trim().max(25).optional().or(z.literal("")),
  subject: z.string().trim().min(2, "Add a quick subject").max(120),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(2000),
  ...spamFields,
});
export type ContactInquiry = z.infer<typeof contactSchema>;
