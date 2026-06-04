import type { Note, SentMatch } from "@/types";

const NOTES_KEY = "matchmaker_notes";
const SENT_KEY = "matchmaker_sent_matches";
const ACTIVITY_KEY = "matchmaker_activity";

export function getNotes(customerId?: string): Note[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(NOTES_KEY);
  const all: Note[] = raw ? JSON.parse(raw) : [];
  return customerId ? all.filter((n) => n.customerId === customerId) : all;
}

export function addNote(note: Omit<Note, "id" | "createdAt">): Note {
  const newNote: Note = {
    ...note,
    id: `note-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  const all = getNotes();
  all.unshift(newNote);
  localStorage.setItem(NOTES_KEY, JSON.stringify(all));
  addActivity(`Note added for customer ${note.customerId}`);
  return newNote;
}

export function getSentMatches(): SentMatch[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(SENT_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function addSentMatch(match: Omit<SentMatch, "id" | "sentAt">): SentMatch {
  const newMatch: SentMatch = {
    ...match,
    id: `sent-${Date.now()}`,
    sentAt: new Date().toISOString(),
  };
  const all = getSentMatches();
  all.unshift(newMatch);
  localStorage.setItem(SENT_KEY, JSON.stringify(all));
  addActivity(`Match sent: ${match.customerName} → ${match.matchName}`);
  return newMatch;
}

export interface ActivityItem {
  id: string;
  message: string;
  timestamp: string;
}

export function getActivity(): ActivityItem[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(ACTIVITY_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function addActivity(message: string): void {
  const items = getActivity();
  items.unshift({ id: `act-${Date.now()}`, message, timestamp: new Date().toISOString() });
  localStorage.setItem(ACTIVITY_KEY, JSON.stringify(items.slice(0, 50)));
}

export function getSentCount(): number {
  return getSentMatches().length;
}
