import { NextResponse } from "next/server";
import { getAllCustomers, getDashboardMetrics } from "@/services/customer-service";

export async function GET() {
  return NextResponse.json({
    customers: getAllCustomers(),
    metrics: getDashboardMetrics(),
  });
}
