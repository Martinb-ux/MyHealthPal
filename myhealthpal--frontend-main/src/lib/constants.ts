// App identity
export const APP_NAME = "MyHealthPal";
export const APP_TAGLINE = "Your trusted virtual health assistant";

// API
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

// Healthcare map
export const DEFAULT_RADIUS_KM = 3;
export const MIN_RADIUS_KM = 1;
export const MAX_RADIUS_KM = 10;

// Chat
export const MAX_MESSAGE_LENGTH = 2000;
export const CHAT_HISTORY_LIMIT = 50;

// Session types
export const SESSION_TYPE = {
  DOCTOR: "DOCTOR",
  THERAPY: "THERAPY",
} as const;

export type SessionType = (typeof SESSION_TYPE)[keyof typeof SESSION_TYPE];

// Sentiment labels
export const SENTIMENT = {
  HAPPY: "happy",
  SAD: "sad",
  NEUTRAL: "neutral",
} as const;

export type Sentiment = (typeof SENTIMENT)[keyof typeof SENTIMENT];

// Message senders
export const SENDER = {
  USER: "USER",
  AI: "AI",
} as const;

export type Sender = (typeof SENDER)[keyof typeof SENDER];

// Navigation links
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Assessment", href: "/assessment-user" },
  { label: "AI Doctor", href: "/doctor" },
  { label: "Pal-Chat", href: "/therapist" },
  { label: "Local Healthcare", href: "/local-healthcare" },
  { label: "About Us", href: "/about-us" },
] as const;

// Emergency hotlines (Malaysia)
export const EMERGENCY_NUMBERS = [
  { name: "Emergency", number: "999" },
  { name: "Ambulance", number: "999" },
  { name: "Police", number: "999" },
  { name: "Fire Department", number: "994" },
  { name: "Mental Health Helpline", number: "15555" },
] as const;
