export type Gender = "Male" | "Female";
export type MaritalStatus = "Never Married" | "Divorced" | "Widowed" | "Separated";
export type JourneyStage =
  | "Lead"
  | "Consultation"
  | "Profile Verified"
  | "Matching"
  | "Meeting Scheduled"
  | "Relationship Progressing";

export type CustomerStatus =
  | "Active"
  | "On Hold"
  | "Paused"
  | "Matched"
  | "Closed";

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  dob: string;
  country: string;
  city: string;
  height: number;
  email: string;
  phone: string;
  college: string;
  degree: string;
  income: number;
  company: string;
  designation: string;
  maritalStatus: MaritalStatus;
  languages: string[];
  siblings: number;
  religion: string;
  caste: string;
  wantKids: "Yes" | "No" | "Maybe";
  openToRelocate: boolean;
  openToPets: boolean;
  lifestyle: string;
  diet: string;
  smoking: "Never" | "Occasionally" | "Regularly";
  drinking: "Never" | "Socially" | "Regularly";
  hobbies: string[];
  familyValues: string;
  careerAmbition: string;
  personalityType: string;
  professionCategory: string;
  cityPreference: string[];
  status: CustomerStatus;
  journeyStage: JourneyStage;
  assignedMatchmakerId: string;
  photoUrl?: string;
  matchesFound: number;
  matchesSent: number;
}

export interface PoolProfile extends Omit<Customer, "status" | "journeyStage" | "assignedMatchmakerId" | "matchesFound" | "matchesSent"> {
  id: string;
  inPool: true;
}

export interface MatchResult {
  profile: PoolProfile;
  score: number;
  reasons: string[];
  confidence?: number;
}

export interface AIMatchInsight {
  matchSummary: string;
  compatibilityExplanation: string;
  personalizedIntroduction: string;
}

export interface EnrichedMatch extends MatchResult {
  ai?: AIMatchInsight;
  radar?: { subject: string; value: number }[];
}

export interface Note {
  id: string;
  customerId: string;
  content: string;
  createdAt: string;
  author: string;
}

export interface SentMatch {
  id: string;
  customerId: string;
  customerName: string;
  matchId: string;
  matchName: string;
  score: number;
  subject: string;
  body: string;
  sentAt: string;
}

export interface DashboardMetrics {
  totalCustomers: number;
  activeMatches: number;
  matchesSent: number;
  successRate: number;
}

export interface AICacheEntry {
  key: string;
  data: AIMatchInsight;
  createdAt: string;
}
