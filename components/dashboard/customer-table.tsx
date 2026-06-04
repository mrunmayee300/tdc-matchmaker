"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { calculateAge } from "@/lib/utils";
import type { Customer } from "@/types";
import { useCustomerFilters } from "@/hooks/use-customers";

export function CustomerTable({ customers }: { customers: Customer[] }) {
  const router = useRouter();
  const {
    search, setSearch,
    city, setCity,
    gender, setGender,
    status, setStatus,
    religion, setReligion,
    filtered,
    cities,
    religions,
  } = useCustomerFilters(customers);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1a2744]/40" />
          <Input
            placeholder="Search by name or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger><SelectValue placeholder="City" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cities</SelectItem>
              {cities.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={gender} onValueChange={setGender}>
            <SelectTrigger><SelectValue placeholder="Gender" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Genders</SelectItem>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {["Active", "On Hold", "Paused", "Matched", "Closed"].map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={religion} onValueChange={setReligion}>
            <SelectTrigger><SelectValue placeholder="Religion" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Religions</SelectItem>
              {religions.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-xl border border-[#1a2744]/10 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-[#faf8f5] text-left text-[#1a2744]/70">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Age</th>
                <th className="px-4 py-3 font-medium">Gender</th>
                <th className="px-4 py-3 font-medium">City</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Marital Status</th>
                <th className="px-4 py-3 font-medium">Matches Found</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-[#1a2744]/50">
                    No customers match your filters
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => router.push(`/customers/${c.id}`)}
                    className="border-b last:border-0 cursor-pointer hover:bg-[#faf8f5]/80 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium text-[#1a2744]">
                      {c.firstName} {c.lastName}
                    </td>
                    <td className="px-4 py-3">{calculateAge(c.dob)}</td>
                    <td className="px-4 py-3">{c.gender}</td>
                    <td className="px-4 py-3">{c.city}</td>
                    <td className="px-4 py-3">
                      <Badge variant={c.status === "Active" ? "success" : "default"}>{c.status}</Badge>
                    </td>
                    <td className="px-4 py-3">{c.maritalStatus}</td>
                    <td className="px-4 py-3">{c.matchesFound}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-xs text-[#1a2744]/50">{filtered.length} of {customers.length} customers</p>
    </div>
  );
}
