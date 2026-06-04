import type { Customer, PoolProfile, MatchResult } from "@/types";
import { calculateAge } from "@/lib/utils";

/**
 * Indian matchmaking scoring inspired by Shaadi.com, Bharat Matrimony,
 * Jeevansathi, and premium concierge services (The Date Crew).
 *
 * Male customers: traditional preference signals (age, height, income parity,
 * religion, language, city, relocation, kids).
 * Female customers: holistic compatibility (career, education, values,
 * lifestyle, personality, relocation, kids).
 */

const WEIGHTS = {
  kids: 20,
  religion: 15,
  language: 10,
  relocation: 10,
  city: 12,
  ageGap: 15,
  height: 10,
  income: 12,
  profession: 14,
  education: 12,
  careerAmbition: 10,
  familyValues: 12,
  lifestyle: 8,
  personality: 8,
  diet: 5,
  pets: 5,
} as const;

function languageOverlap(a: string[], b: string[]): number {
  const shared = a.filter((l) => b.includes(l));
  if (shared.length >= 2) return 1;
  if (shared.length === 1) return 0.6;
  return 0;
}

function cityMatch(customer: Customer, candidate: PoolProfile): number {
  if (customer.city === candidate.city) return 1;
  if (customer.cityPreference.includes(candidate.city)) return 0.9;
  if (candidate.cityPreference.includes(customer.city)) return 0.85;
  const overlap = customer.cityPreference.filter((c) => candidate.cityPreference.includes(c));
  if (overlap.length > 0) return 0.7;
  return 0.2;
}

function kidsMatch(a: Customer["wantKids"], b: PoolProfile["wantKids"]): number {
  if (a === b) return 1;
  if (a === "Maybe" || b === "Maybe") return 0.7;
  return 0;
}

function relocationMatch(a: boolean, b: boolean): number {
  if (a && b) return 1;
  if (a || b) return 0.6;
  return 0.3;
}

function educationTier(degree: string): number {
  const premium = ["MBA", "M.Tech", "MBBS", "CA", "LLB"];
  const grad = ["B.Tech", "MSc", "BBA"];
  if (premium.some((d) => degree.includes(d))) return 3;
  if (grad.some((d) => degree.includes(d))) return 2;
  return 1;
}

function scoreMaleCustomer(customer: Customer, candidate: PoolProfile): MatchResult {
  const reasons: string[] = [];
  let totalWeight = 0;
  let earned = 0;

  const custAge = calculateAge(customer.dob);
  const candAge = calculateAge(candidate.dob);

  // Age: prefer younger woman
  totalWeight += WEIGHTS.ageGap;
  let ageScore = 0;
  if (candAge < custAge) {
    const gap = custAge - candAge;
    ageScore = gap <= 6 ? 1 : gap <= 10 ? 0.7 : 0.4;
    if (ageScore >= 0.7) reasons.push(`Age alignment: ${candAge} complements client's ${custAge}`);
  }
  earned += ageScore * WEIGHTS.ageGap;

  // Height: prefer shorter
  totalWeight += WEIGHTS.height;
  const heightScore = candidate.height <= customer.height ? (customer.height - candidate.height >= 5 ? 1 : 0.75) : 0.35;
  if (heightScore >= 0.75) reasons.push("Height preferences align with traditional expectations");
  earned += heightScore * WEIGHTS.height;

  // Income: prefer woman earns less or comparable
  totalWeight += WEIGHTS.income;
  let incomeScore = 0;
  if (candidate.income <= customer.income * 0.85) incomeScore = 1;
  else if (candidate.income <= customer.income) incomeScore = 0.8;
  else if (candidate.income <= customer.income * 1.15) incomeScore = 0.5;
  else incomeScore = 0.25;
  if (incomeScore >= 0.8) reasons.push("Income profile supports balanced partnership dynamics");
  earned += incomeScore * WEIGHTS.income;

  // Kids
  totalWeight += WEIGHTS.kids;
  const k = kidsMatch(customer.wantKids, candidate.wantKids);
  if (k === 1) reasons.push("Aligned on children and family planning");
  earned += k * WEIGHTS.kids;

  // Religion
  totalWeight += WEIGHTS.religion;
  const rel = customer.religion === candidate.religion ? 1 : 0;
  if (rel) reasons.push(`Shared ${customer.religion} faith background`);
  earned += rel * WEIGHTS.religion;

  // Language
  totalWeight += WEIGHTS.language;
  const lang = languageOverlap(customer.languages, candidate.languages);
  if (lang >= 0.6) reasons.push("Common language for family communication");
  earned += lang * WEIGHTS.language;

  // City
  totalWeight += WEIGHTS.city;
  const city = cityMatch(customer, candidate);
  if (city >= 0.7) reasons.push("Geographic preferences align");
  earned += city * WEIGHTS.city;

  // Relocation
  totalWeight += WEIGHTS.relocation;
  const reloc = relocationMatch(customer.openToRelocate, candidate.openToRelocate);
  if (reloc >= 0.6) reasons.push("Relocation flexibility is compatible");
  earned += reloc * WEIGHTS.relocation;

  // Pets
  totalWeight += WEIGHTS.pets;
  const pets = customer.openToPets === candidate.openToPets ? 1 : 0.5;
  earned += pets * WEIGHTS.pets;

  // Diet (bonus for male)
  totalWeight += WEIGHTS.diet;
  const diet = customer.diet === candidate.diet ? 1 : customer.diet.includes("Vegetarian") && candidate.diet.includes("Vegetarian") ? 0.8 : 0.4;
  earned += diet * WEIGHTS.diet;

  const score = Math.round((earned / totalWeight) * 100);
  return { profile: candidate, score: Math.min(100, score), reasons, confidence: Math.min(98, score + randomJitter(candidate.id)) };
}

function scoreFemaleCustomer(customer: Customer, candidate: PoolProfile): MatchResult {
  const reasons: string[] = [];
  let totalWeight = 0;
  let earned = 0;

  // Profession compatibility
  totalWeight += WEIGHTS.profession;
  const profMap: Record<string, string[]> = {
    Technology: ["Technology", "Consulting", "Finance"],
    Finance: ["Finance", "Consulting", "Technology"],
    Healthcare: ["Healthcare", "Education"],
    Entrepreneur: ["Entrepreneur", "Technology", "Creative Arts", "Real Estate"],
    Consulting: ["Consulting", "Finance", "Technology"],
  };
  const compatible = profMap[customer.professionCategory] ?? [customer.professionCategory];
  const profScore = compatible.includes(candidate.professionCategory) ? 1 : candidate.professionCategory === customer.professionCategory ? 1 : 0.45;
  if (profScore >= 0.8) reasons.push(`Profession synergy: ${candidate.professionCategory} complements ${customer.professionCategory}`);
  earned += profScore * WEIGHTS.profession;

  // Education
  totalWeight += WEIGHTS.education;
  const eduDiff = Math.abs(educationTier(customer.degree) - educationTier(candidate.degree));
  const eduScore = eduDiff === 0 ? 1 : eduDiff === 1 ? 0.75 : 0.45;
  if (eduScore >= 0.75) reasons.push("Education levels are well matched");
  earned += eduScore * WEIGHTS.education;

  // Career ambition
  totalWeight += WEIGHTS.careerAmbition;
  const ambScore = customer.careerAmbition === candidate.careerAmbition ? 1 : ["High Growth", "Entrepreneurial"].includes(customer.careerAmbition) && ["High Growth", "Entrepreneurial"].includes(candidate.careerAmbition) ? 0.85 : 0.5;
  if (ambScore >= 0.85) reasons.push("Career ambition and life goals align");
  earned += ambScore * WEIGHTS.careerAmbition;

  // Family values
  totalWeight += WEIGHTS.familyValues;
  const fvScore = customer.familyValues === candidate.familyValues ? 1 : ["Moderate", "Liberal"].includes(customer.familyValues) && ["Moderate", "Liberal"].includes(candidate.familyValues) ? 0.8 : 0.45;
  if (fvScore >= 0.8) reasons.push("Compatible family values and outlook");
  earned += fvScore * WEIGHTS.familyValues;

  // Kids
  totalWeight += WEIGHTS.kids;
  const k = kidsMatch(customer.wantKids, candidate.wantKids);
  if (k === 1) reasons.push("Shared vision on children and family");
  earned += k * WEIGHTS.kids;

  // Relocation
  totalWeight += WEIGHTS.relocation;
  const reloc = relocationMatch(customer.openToRelocate, candidate.openToRelocate);
  if (reloc >= 0.6) reasons.push("Relocation preferences align");
  earned += reloc * WEIGHTS.relocation;

  // Lifestyle
  totalWeight += WEIGHTS.lifestyle;
  const lifeScore = customer.lifestyle === candidate.lifestyle ? 1 : ["Modern", "Cosmopolitan"].includes(customer.lifestyle) && ["Modern", "Cosmopolitan"].includes(candidate.lifestyle) ? 0.85 : 0.5;
  if (lifeScore >= 0.85) reasons.push("Lifestyle compatibility supports long-term harmony");
  earned += lifeScore * WEIGHTS.lifestyle;

  // Personality
  totalWeight += WEIGHTS.personality;
  const persScore = customer.personalityType === candidate.personalityType ? 1 : ["Introvert", "Ambivert"].includes(customer.personalityType) && ["Introvert", "Ambivert"].includes(candidate.personalityType) ? 0.8 : 0.55;
  if (persScore >= 0.8) reasons.push("Personality types complement each other");
  earned += persScore * WEIGHTS.personality;

  // Religion (still relevant)
  totalWeight += WEIGHTS.religion;
  const rel = customer.religion === candidate.religion ? 1 : 0.2;
  if (rel) reasons.push(`Shared ${customer.religion} background`);
  earned += rel * WEIGHTS.religion;

  // Language
  totalWeight += WEIGHTS.language;
  const lang = languageOverlap(customer.languages, candidate.languages);
  if (lang >= 0.6) reasons.push("Language overlap for daily life");
  earned += lang * WEIGHTS.language;

  // City
  totalWeight += WEIGHTS.city;
  const city = cityMatch(customer, candidate);
  if (city >= 0.7) reasons.push("City and location preferences match");
  earned += city * WEIGHTS.city;

  const score = Math.round((earned / totalWeight) * 100);
  return { profile: candidate, score: Math.min(100, score), reasons, confidence: Math.min(98, score + randomJitter(candidate.id)) };
}

function randomJitter(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h + id.charCodeAt(i)) % 5;
  return h - 2;
}

export function scoreMatch(customer: Customer, candidate: PoolProfile): MatchResult {
  if (customer.gender === "Male") {
    return scoreMaleCustomer(customer, candidate);
  }
  return scoreFemaleCustomer(customer, candidate);
}

export function findTopMatches(
  customer: Customer,
  pool: PoolProfile[],
  limit = 5
): MatchResult[] {
  const scored = pool
    .map((p) => scoreMatch(customer, p))
    .filter((m) => m.score >= 60)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit);
}

export function getRadarDimensions(customer: Customer, match: PoolProfile): { subject: string; value: number }[] {
  const result = scoreMatch(customer, match);
  const base = result.score;
  return [
    { subject: "Values", value: Math.min(100, base + randomJitter(match.id + "v")) },
    { subject: "Career", value: Math.min(100, base - 5 + randomJitter(match.id + "c")) },
    { subject: "Family", value: Math.min(100, base + randomJitter(match.id + "f")) },
    { subject: "Lifestyle", value: Math.min(100, base - 3 + randomJitter(match.id + "l")) },
    { subject: "Location", value: Math.min(100, base + randomJitter(match.id + "g")) },
    { subject: "Personality", value: Math.min(100, base - 2 + randomJitter(match.id + "p")) },
  ];
}

export function calculateProfileCompleteness(customer: Customer): number {
  const fields: (keyof Customer)[] = [
    "firstName", "lastName", "email", "phone", "college", "degree", "company",
    "designation", "religion", "caste", "hobbies", "familyValues", "careerAmbition",
    "personalityType", "lifestyle", "diet",
  ];
  let filled = 0;
  for (const f of fields) {
    const v = customer[f];
    if (v !== undefined && v !== null && v !== "" && (!Array.isArray(v) || v.length > 0)) filled++;
  }
  return Math.round((filled / fields.length) * 100);
}
