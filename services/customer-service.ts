import customersData from "@/data/customers.json";
import poolMaleData from "@/data/pool-male.json";
import poolFemaleData from "@/data/pool-female.json";
import type { Customer, PoolProfile, DashboardMetrics } from "@/types";
import { findTopMatches } from "./matching-engine";

const customers = customersData as Customer[];
const poolMale = poolMaleData as PoolProfile[];
const poolFemale = poolFemaleData as PoolProfile[];

export const POOL_COUNTS = {
  male: poolMale.length,
  female: poolFemale.length,
} as const;

export function getPoolStats(customerId: string) {
  const customer = getCustomerById(customerId);
  if (!customer) return null;
  const pool = getPoolForCustomer(customer);
  const oppositeGender = customer.gender === "Male" ? "Female" : "Male";
  return {
    customerId,
    oppositeGender,
    poolSize: pool.length,
    meetsMinimum: pool.length >= 100,
    poolGender: oppositeGender,
  };
}

export function getAllCustomers(): Customer[] {
  return customers;
}

export function getCustomerById(id: string): Customer | undefined {
  return customers.find((c) => c.id === id);
}

export function getPoolForCustomer(customer: Customer): PoolProfile[] {
  return customer.gender === "Male" ? poolFemale : poolMale;
}

export function getPoolForCustomerId(customerId: string): PoolProfile[] {
  const customer = getCustomerById(customerId);
  if (!customer) return [];
  return getPoolForCustomer(customer);
}

export function getMatchesForCustomer(customerId: string, limit = 5) {
  const customer = getCustomerById(customerId);
  if (!customer) return [];
  const pool = getPoolForCustomer(customer);
  return findTopMatches(customer, pool, limit);
}

export function getDashboardMetrics(sentCount = 0): DashboardMetrics {
  const total = customers.length;
  const activeMatches = customers.filter((c) => c.status === "Active" || c.journeyStage === "Matching").length;
  const matchesSent = customers.reduce((s, c) => s + c.matchesSent, 0) + sentCount;
  const success = customers.filter((c) => c.journeyStage === "Relationship Progressing").length;
  const successRate = total > 0 ? Math.round((success / total) * 100) : 0;

  return {
    totalCustomers: total,
    activeMatches,
    matchesSent,
    successRate,
  };
}

export function filterCustomers(
  customers: Customer[],
  filters: {
    search?: string;
    city?: string;
    gender?: string;
    status?: string;
    religion?: string;
  }
): Customer[] {
  return customers.filter((c) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const name = `${c.firstName} ${c.lastName}`.toLowerCase();
      if (!name.includes(q) && !c.city.toLowerCase().includes(q)) return false;
    }
    if (filters.city && filters.city !== "all" && c.city !== filters.city) return false;
    if (filters.gender && filters.gender !== "all" && c.gender !== filters.gender) return false;
    if (filters.status && filters.status !== "all" && c.status !== filters.status) return false;
    if (filters.religion && filters.religion !== "all" && c.religion !== filters.religion) return false;
    return true;
  });
}

export function getAnalyticsData() {
  const scoreBuckets = { "90+": 0, "75-89": 0, "60-74": 0, "below60": 0 };
  const statusCount: Record<string, number> = {};
  const cityCount: Record<string, number> = {};
  const religionCount: Record<string, number> = {};

  for (const c of customers) {
    statusCount[c.status] = (statusCount[c.status] ?? 0) + 1;
    cityCount[c.city] = (cityCount[c.city] ?? 0) + 1;
    religionCount[c.religion] = (religionCount[c.religion] ?? 0) + 1;

    const matches = findTopMatches(c, getPoolForCustomer(c), 1);
    const top = matches[0]?.score ?? 0;
    if (top >= 90) scoreBuckets["90+"]++;
    else if (top >= 75) scoreBuckets["75-89"]++;
    else if (top >= 60) scoreBuckets["60-74"]++;
    else scoreBuckets.below60++;
  }

  return {
    scoreDistribution: Object.entries(scoreBuckets).map(([name, value]) => ({ name, value })),
    statusDistribution: Object.entries(statusCount).map(([name, value]) => ({ name, value })),
    topCities: Object.entries(cityCount)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value),
    religionDistribution: Object.entries(religionCount).map(([name, value]) => ({ name, value })),
  };
}
