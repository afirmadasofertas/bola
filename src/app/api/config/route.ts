import { NextResponse } from "next/server";
import { readSiteConfig, validateSiteConfig, writeSiteConfig } from "@/lib/site-config/server";
import type { SiteConfig } from "@/lib/site-config/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = await readSiteConfig();
  return NextResponse.json(config);
}

export async function POST(request: Request) {
  const config = (await request.json()) as SiteConfig;
  const validationError = validateSiteConfig(config);

  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  await writeSiteConfig(config);
  return NextResponse.json({ ok: true, config });
}
