// Shared TypeScript types used across the MyHealthPal frontend

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  gender: string;
  medicalHistory?: string;
}

export interface Session {
  id: number;
  userId: number;
  type: "DOCTOR" | "THERAPY";
  createdAt: string;
}

export interface Message {
  id: number;
  sessionId: number;
  sender: "USER" | "AI";
  content: string;
  timestamp: string;
}

export interface Diagnosis {
  id: number;
  sessionId: number;
  diagnosisText: string;
  createdAt: string;
}

export interface HealthcarePlace {
  id: number;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  imageUrl?: string;
  link?: string;
}

export interface SentimentResult {
  sentiment: "happy" | "sad" | "neutral";
  confidence: number;
}

export interface ApiError {
  message: string;
  status: number;
}
