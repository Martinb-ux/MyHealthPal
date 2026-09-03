/**
 * Formats a distance in km to a readable string.
 * e.g. 0.4 → "400 m", 2.5 → "2.5 km"
 */
export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toFixed(1)} km`;
}

/**
 * Formats a sentiment label to a human-readable string with emoji.
 */
export function formatSentiment(sentiment: "happy" | "sad" | "neutral"): string {
  const map = {
    happy: "Happy",
    sad: "Sad",
    neutral: "Neutral",
  };
  return map[sentiment] ?? sentiment;
}

/**
 * Formats a sender label for display in chat.
 */
export function formatSender(sender: "USER" | "AI"): string {
  return sender === "USER" ? "You" : "Spigniv";
}

/**
 * Formats a session type for display.
 */
export function formatSessionType(type: "DOCTOR" | "THERAPY"): string {
  return type === "DOCTOR" ? "Medical Consultation" : "Therapy Session";
}

/**
 * Formats a relative time string from a timestamp.
 * e.g. "just now", "2 minutes ago", "1 hour ago"
 */
export function timeAgo(timestamp: string): string {
  const diff = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);

  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
  return `${Math.floor(diff / 86400)} days ago`;
}
