import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import PracticePlanDisplay from "@/components/PracticePlanDisplay";
import { createSupabaseClient } from "@/lib/supabase";
import { FOCUS_SKILLS } from "@/types/practice-plan";
import type { SavedPlanRow } from "@/types/saved-plan";
import type { FocusSkill } from "@/types/practice-plan";

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function focusSkillLabel(value: string) {
  return FOCUS_SKILLS.find((s) => s.value === value)?.label ?? value;
}

export default async function SavedPlanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let plan: SavedPlanRow | null = null;

  try {
    const supabase = createSupabaseClient();
    const { data, error } = await supabase
      .from("practice_plans")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      notFound();
    }

    plan = data as SavedPlanRow;
  } catch {
    notFound();
  }

  return (
    <div className="min-h-full bg-gray-50">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Link
          href="/saved-plans"
          className="mb-6 inline-block text-sm font-medium text-orange-600 hover:text-orange-700"
        >
          ← Back to saved plans
        </Link>

        <div className="mb-6">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            {plan.name}
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Saved on {formatDate(plan.created_at)}
          </p>
          <p className="mt-1 text-sm text-gray-600">
            {plan.number_of_players} players · Ages {plan.age_group} ·{" "}
            {plan.session_length} minutes · Emphasis:{" "}
            {focusSkillLabel(plan.focus_skill)}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <PracticePlanDisplay
            plan={plan.plan_content}
            emphasisSkill={plan.focus_skill as FocusSkill}
            title="Practice Plan"
          />
        </div>
      </main>
    </div>
  );
}
