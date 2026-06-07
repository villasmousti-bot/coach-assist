import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import type {
  AgeGroup,
  FocusSkill,
  PracticePlan,
  PracticePlanRequest,
} from "@/types/practice-plan";
import {
  AGE_GROUPS,
  EQUIPMENT_OPTIONS,
  FOCUS_SKILLS,
  FUNDAMENTALS,
  SESSION_LENGTHS,
} from "@/types/practice-plan";

const VALID_AGE_GROUPS = new Set(AGE_GROUPS.map((g) => g.value));
const VALID_FOCUS_SKILLS = new Set(FOCUS_SKILLS.map((s) => s.value));
const VALID_EQUIPMENT = new Set(EQUIPMENT_OPTIONS.map((e) => e.value));
const VALID_SESSION_LENGTHS = new Set<number>(SESSION_LENGTHS);

function isValidRequest(body: unknown): body is PracticePlanRequest {
  if (!body || typeof body !== "object") return false;

  const { numPlayers, ageGroup, sessionLength, focusSkill, equipment } =
    body as PracticePlanRequest;

  return (
    typeof numPlayers === "number" &&
    Number.isInteger(numPlayers) &&
    numPlayers >= 1 &&
    VALID_AGE_GROUPS.has(ageGroup as AgeGroup) &&
    VALID_SESSION_LENGTHS.has(sessionLength) &&
    VALID_FOCUS_SKILLS.has(focusSkill as FocusSkill) &&
    Array.isArray(equipment) &&
    equipment.every((item) => VALID_EQUIPMENT.has(item))
  );
}

function extractJson(text: string): PracticePlan {
  const trimmed = text.trim();
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  const jsonStr = fenceMatch ? fenceMatch[1].trim() : trimmed;
  return JSON.parse(jsonStr) as PracticePlan;
}

function buildPrompt(request: PracticePlanRequest): string {
  const equipmentList =
    request.equipment.length > 0
      ? request.equipment.join(", ")
      : "basic gym equipment only";

  return `You are an expert youth basketball coach. Create a balanced practice plan for:
- ${request.numPlayers} players
- Age group: ${request.ageGroup} years old
- Session length: ${request.sessionLength} minutes
- Extra emphasis: ${request.focusSkill}
- Equipment available: ${equipmentList}

Return ONLY valid JSON (no markdown, no explanation) matching this exact structure:
{
  "warmup": [{ "name": string, "duration": number, "description": string, "skills": string[], "coachingTips": string[] }],
  "mainDrills": [{ "name": string, "duration": number, "description": string, "skills": string[], "coachingTips": string[] }],
  "cooldown": [{ "name": string, "duration": number, "description": string, "skills": string[], "coachingTips": string[] }],
  "notes": string
}

Rules:
- Drill durations are in minutes; total should roughly equal ${request.sessionLength} minutes.
- Every session must cover ALL basketball fundamentals: ${FUNDAMENTALS.join(", ")}. Do not skip any of these areas.
- The coach selected "${request.focusSkill}" for extra emphasis — allocate more time and drills to that skill, but still include the other fundamentals.
- Include 2–3 warmup drills, 4–6 main drills spanning all fundamentals, and 1–2 cooldown drills.
- Age-appropriate language and activities for ${request.ageGroup} year olds.
- Each drill should have 2–3 coaching tips.
- Each drill must include a "skills" array with one or more relevant tags from: ${FUNDAMENTALS.join(", ")}.
- Only use equipment listed as available.`;
}

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY is not configured" },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!isValidRequest(body)) {
    return NextResponse.json(
      { error: "Invalid practice plan request" },
      { status: 400 },
    );
  }

  const anthropic = new Anthropic({ apiKey });

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 2048,
      messages: [{ role: "user", content: buildPrompt(body) }],
    });

    const textBlock = message.content.find((block) => block.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return NextResponse.json(
        { error: "No response from AI" },
        { status: 500 },
      );
    }

    const plan = extractJson(textBlock.text);
    return NextResponse.json(plan);
  } catch (error) {
    console.error("Generate practice plan error:", error);
    return NextResponse.json(
      { error: "Failed to generate practice plan" },
      { status: 500 },
    );
  }
}
