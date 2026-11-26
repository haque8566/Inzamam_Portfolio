import { getSiteViews, incrementSiteViews } from "@/lib/db";
import { jsonOk } from "@/lib/api-utils";

export async function GET() {
  return jsonOk({ totalViews: getSiteViews() });
}

export async function POST() {
  const totalViews = incrementSiteViews();
  return jsonOk({ totalViews });
}
