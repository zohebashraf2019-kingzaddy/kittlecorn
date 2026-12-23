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

export const bagItemSchema = z.object({
  id: z.string().max(60),
  kind: z.literal("flavor"),
  flavorId: z.string().max(60),
  qty: z.number().int().min(1).max(99),
});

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

/** Preferred pickup times at online checkout (Pacific). */
export const pickupWindows = [
  { id: "morning", label: "Morning", time: "10:00" },
  { id: "afternoon", label: "Afternoon", time: "14:00" },
  { id: "evening", label: "Evening", time: "17:00" },
] as const;

const checkoutFields = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(80),
  phone,
  email: z.email("Please enter a valid email address").max(120),
  pickup: z.enum(["local", "event"]),
  pickupDate: optionalText(10),
  pickupWindow: z.enum(["morning", "afternoon", "evening"]),
  eventId: optionalText(80),
  notes: optionalText(300),
  ...spamFields,
});
const needsDate = (d: { pickup: string; pickupDate?: string }) => d.pickup === "event" || Boolean(d.pickupDate);
const dateError = { path: ["pickupDate"], message: "Please choose a pickup date" };

export const checkoutFormSchema = checkoutFields.refine(needsDate, dateError);
export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;
export const checkoutSchema = checkoutFields.extend({ items: z.array(bagItemSchema).min(1).max(50) }).refine(needsDate, dateError);
export type CheckoutOrder = z.infer<typeof checkoutSchema>;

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
