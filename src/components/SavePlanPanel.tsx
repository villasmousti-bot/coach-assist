"use client";

import { useState } from "react";
import Link from "next/link";
import type { PracticePlanRequest, PracticePlan } from "@/types/practice-plan";

export default function SavePlanPanel({
  plan,
  request,
}: {
  plan: PracticePlan;
  request: PracticePlanRequest;
}) {
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    setSaving(true);
    setError(null);

    try {
      const res = await fetch("/api/plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          number_of_players: request.numPlayers,
          age_group: request.ageGroup,
          session_length: request.sessionLength,
          focus_skill: request.focusSkill,
          equipment_available: request.equipment,
          plan_content: plan,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Failed to save plan");
      }

      setSavedId(data.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  if (savedId) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
        Plan saved!{" "}
        <Link
          href={`/saved-plans/${savedId}`}
          className="font-medium text-green-900 underline hover:no-underline"
        >
          View saved plan
        </Link>{" "}
        or{" "}
        <Link
          href="/saved-plans"
          className="font-medium text-green-900 underline hover:no-underline"
        >
          see all saved plans
        </Link>
        .
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSave}
      className="rounded-lg border border-gray-200 bg-white p-4"
    >
      <h3 className="mb-3 text-sm font-semibold text-gray-900">Save this plan</h3>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          required
          placeholder="e.g. Tuesday U10 session"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <button
          type="submit"
          disabled={saving || !name.trim()}
          className="rounded-lg border border-orange-500 bg-white px-4 py-2 text-sm font-semibold text-orange-600 transition-colors hover:bg-orange-50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save Plan"}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
