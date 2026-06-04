"use client";

import { useMemo, useState } from "react";
import type { Customer } from "@/types";

export function useCustomerFilters(customers: Customer[]) {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("all");
  const [gender, setGender] = useState("all");
  const [status, setStatus] = useState("all");
  const [religion, setReligion] = useState("all");

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      if (search) {
        const q = search.toLowerCase();
        const name = `${c.firstName} ${c.lastName}`.toLowerCase();
        if (!name.includes(q) && !c.city.toLowerCase().includes(q)) return false;
      }
      if (city !== "all" && c.city !== city) return false;
      if (gender !== "all" && c.gender !== gender) return false;
      if (status !== "all" && c.status !== status) return false;
      if (religion !== "all" && c.religion !== religion) return false;
      return true;
    });
  }, [customers, search, city, gender, status, religion]);

  const cities = useMemo(() => [...new Set(customers.map((c) => c.city))].sort(), [customers]);
  const religions = useMemo(() => [...new Set(customers.map((c) => c.religion))].sort(), [customers]);

  return {
    search, setSearch,
    city, setCity,
    gender, setGender,
    status, setStatus,
    religion, setReligion,
    filtered,
    cities,
    religions,
  };
}
