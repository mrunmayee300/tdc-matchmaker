import { NextResponse } from "next/server";
import { getAnalyticsData } from "@/services/customer-service";

export async function GET() {
  return NextResponse.json(getAnalyticsData());
}
