import Link from "next/link";
import Header from "@/components/Header";
import { createSupabaseClient } from "@/lib/supabase";
import { FOCUS_SKILLS } from "@/types/practice-plan";
import type { SavedPlanSummary } from "@/types/saved-plan";

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function focusSkillLabel(value: string) {
  return FOCUS_SKILLS.find((s) => s.value === value)?.label ?? value;
}

export default async function SavedPlansPage() {
  let plans: SavedPlanSummary[] = [];
  let error: string | null = null;

  try {
    const supabase = createSupabaseClient();
    const { data, error: fetchError } = await supabase
      .from("practice_plans")
      .select(
        "id, created_at, name, number_of_players, age_group, session_length, focus_skill",
      )
      .order("created_at", { ascending: false });

    if (fetchError) {
      error = fetchError.message;
    } else {
      plans = (data ?? []) as SavedPlanSummary[];
    }
  } catch (err) {
    error =
      err instanceof Error ? err.message : "Failed to load saved plans";
  }

  return (
    <div className="min-h-full bg-gray-50">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Saved Plans
          </h2>
          <p className="mt-2 text-gray-600">
            View and revisit your previously saved practice sessions.
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {!error && plans.length === 0 && (
          <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
            <p className="text-gray-600">No saved plans yet.</p>
            <Link
              href="/"
              className="mt-4 inline-block text-sm font-medium text-orange-600 hover:text-orange-700"
            >
              Generate your first plan
            </Link>
          </div>
        )}

        {!error && plans.length > 0 && (
          <ul className="space-y-3">
            {plans.map((plan) => (
              <li key={plan.id}>
                <Link
                  href={`/saved-plans/${plan.id}`}
                  className="block rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-colors hover:border-orange-200 hover:bg-orange-50/30"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {plan.name}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {plan.number_of_players} players · Ages {plan.age_group}{" "}
                        · {plan.session_length} min · Emphasis:{" "}
                        {focusSkillLabel(plan.focus_skill)}
                      </p>
                    </div>
                    <time
                      dateTime={plan.created_at}
                      className="shrink-0 text-xs text-gray-400"
                    >
                      {formatDate(plan.created_at)}
                    </time>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
