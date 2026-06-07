import { NextResponse } from "next/server";
import { createSupabaseClient } from "@/lib/supabase";
import type { SavePlanPayload } from "@/types/saved-plan";

function isValidPayload(body: unknown): body is SavePlanPayload {
  if (!body || typeof body !== "object") return false;

  const payload = body as SavePlanPayload;

  return (
    typeof payload.name === "string" &&
    payload.name.trim().length > 0 &&
    typeof payload.number_of_players === "number" &&
    payload.number_of_players >= 1 &&
    typeof payload.age_group === "string" &&
    typeof payload.session_length === "number" &&
    typeof payload.focus_skill === "string" &&
    Array.isArray(payload.equipment_available) &&
    payload.plan_content !== null &&
    typeof payload.plan_content === "object"
  );
}

export async function GET() {
  try {
    const supabase = createSupabaseClient();
    const { data, error } = await supabase
      .from("practice_plans")
      .select(
        "id, created_at, name, number_of_players, age_group, session_length, focus_skill",
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Fetch plans error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Fetch plans error:", error);
    return NextResponse.json(
      { error: "Failed to fetch saved plans" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!isValidPayload(body)) {
    return NextResponse.json({ error: "Invalid plan data" }, { status: 400 });
  }

  try {
    const supabase = createSupabaseClient();
    const { data, error } = await supabase
      .from("practice_plans")
      .insert({
        name: body.name.trim(),
        number_of_players: body.number_of_players,
        age_group: body.age_group,
        session_length: body.session_length,
        focus_skill: body.focus_skill,
        equipment_available: body.equipment_available,
        plan_content: body.plan_content,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Save plan error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ id: data.id });
  } catch (error) {
    console.error("Save plan error:", error);
    return NextResponse.json(
      { error: "Failed to save practice plan" },
      { status: 500 },
    );
  }
}
