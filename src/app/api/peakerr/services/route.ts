import { NextRequest, NextResponse } from "next/server";
import { getCache, setCache } from "@/lib/cache";
import { PeakerrClient, type PeakerrService } from "@/lib/peakerr";

export const runtime = "nodejs";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

async function getServices(req: NextRequest) {
  const apiKey = process.env.PEAKERR_API_KEY;
  const url = new URL(req.url);
  const page = parseInt(url.searchParams.get("page") ?? "1");
  const limit = Math.min(parseInt(url.searchParams.get("limit") ?? "50"), 100);

  if (!apiKey) {
    return NextResponse.json({ 
      error: "Missing env: PEAKERR_API_KEY", 
      envSample: Object.keys(process.env).slice(0, 10)
    }, { 
      status: 500,
      headers: corsHeaders
    });
  }

  const cacheKey = "peakerr:services";
  let services = getCache<PeakerrService[]>(cacheKey);
  
  if (!services) {
    try {
      const client = new PeakerrClient({ apiKey });
      services = await client.listServices();
      setCache(cacheKey, services, 10 * 60 * 1000);
    } catch (e) {
      return NextResponse.json({ 
        error: e instanceof Error ? e.message : "Unknown error"
      }, { 
        status: 500,
        headers: corsHeaders
      });
    }
  }

  const start = (page - 1) * limit;
  const end = start + limit;
  const paginatedServices = services.slice(start, end);

  return NextResponse.json({ 
    services: paginatedServices, 
    total: services.length,
    page,
    limit,
    cached: true
  }, { headers: corsHeaders });
}

export async function POST(req: NextRequest) {
  return getServices(req);
}

export async function GET(req: NextRequest) {
  return getServices(req);
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

