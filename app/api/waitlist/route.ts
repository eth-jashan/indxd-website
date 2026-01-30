import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { waitlistSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = waitlistSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.issues[0].message },
        { status: 400 }
      );
    }

    const { email, source, utm_source, utm_medium, utm_campaign } = result.data;

    const ip =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip");
    const userAgent = request.headers.get("user-agent");
    const referrer = request.headers.get("referer");

    const supabase = createClient();

    const { data, error } = await supabase
      .from("waitlist")
      .insert({
        email: email.toLowerCase().trim(),
        source,
        referrer,
        utm_source: utm_source??'',
        utm_medium: utm_medium??'',
        utm_campaign: utm_campaign??'',
        ip_address: ip??'',
        user_agent: userAgent??'',
      })
      .select("id, email")
      .single();

    if (error?.code === "23505") {
      return NextResponse.json(
        { success: false, error: "This email is already on the waitlist" },
        { status: 409 }
      );
    }

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { success: false, error: "Something went wrong. Please try again." },
        { status: 500 }
      );
    }

    const { count } = await supabase
      .from("waitlist")
      .select("*", { count: "exact", head: true });

    return NextResponse.json(
      {
        success: true,
        message: "You're on the list!",
        data: {
          id: data.id,
          email: data.email,
          position: count || 0,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
