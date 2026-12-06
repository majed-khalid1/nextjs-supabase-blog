import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET(request) {
  const requestUrl = new URL(request.url);
  const searchParams = requestUrl.searchParams;
  const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL || requestUrl.origin)
    .origin;
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();

    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(origin);
    }

    console.error("OAuth callback error:", error.message);
  }

  return NextResponse.redirect(`${origin}/login`);
}
