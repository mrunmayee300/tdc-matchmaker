import { NextResponse } from "next/server";
import {
  getCustomerById,
  getPoolForCustomerId,
  getPoolStats,
  POOL_COUNTS,
} from "@/services/customer-service";
import { calculateAge } from "@/lib/utils";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const customer = getCustomerById(id);
  if (!customer) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }

  const stats = getPoolStats(id);
  const pool = getPoolForCustomerId(id);
  const { searchParams } = new URL(request.url);
  const previewLimit = Math.min(Number(searchParams.get("preview") ?? 10), 50);

  const preview = pool.slice(0, previewLimit).map((p) => ({
    id: p.id,
    name: `${p.firstName} ${p.lastName}`,
    age: calculateAge(p.dob),
    city: p.city,
    profession: p.designation,
    religion: p.religion,
  }));

  return NextResponse.json({
    stats,
    totals: POOL_COUNTS,
    preview,
    remaining: Math.max(0, pool.length - previewLimit),
  });
}
