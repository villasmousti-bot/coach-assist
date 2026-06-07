"use client";

import { useState } from "react";
import type {
  AgeGroup,
  Equipment,
  FocusSkill,
  PracticePlan,
  PracticePlanRequest,
} from "@/types/practice-plan";
import {
  AGE_GROUPS,
  EQUIPMENT_OPTIONS,
  FOCUS_SKILLS,
  SESSION_LENGTHS,
} from "@/types/practice-plan";
import PracticePlanDisplay from "@/components/PracticePlanDisplay";
import SavePlanPanel from "@/components/SavePlanPanel";

const defaultForm: PracticePlanRequest = {
  numPlayers: 10,
  ageGroup: "9-11",
  sessionLength: 60,
  focusSkill: "dribbling",
  equipment: ["basketballs", "cones"],
};

export default function PracticePlanForm() {
  const [form, setForm] = useState<PracticePlanRequest>(defaultForm);
  const [numPlayersInput, setNumPlayersInput] = useState(
    String(defaultForm.numPlayers),
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<PracticePlan | null>(null);
  const [lastRequest, setLastRequest] = useState<PracticePlanRequest | null>(
    null,
  );

  function toggleEquipment(item: Equipment) {
    setForm((prev) => ({
      ...prev,
      equipment: prev.equipment.includes(item)
        ? prev.equipment.filter((e) => e !== item)
        : [...prev.equipment, item],
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPlan(null);
    setLastRequest(null);

    const numPlayers = parseInt(numPlayersInput, 10);
    if (!numPlayersInput.trim() || Number.isNaN(numPlayers) || numPlayers < 1) {
      setError("Please enter a valid number of players.");
      setLoading(false);
      return;
    }

    const request: PracticePlanRequest = { ...form, numPlayers };

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Failed to generate practice plan");
      }

      setPlan(data as PracticePlan);
      setLastRequest(request);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500";

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="numPlayers"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Number of players
            </label>
            <input
              id="numPlayers"
              type="text"
              inputMode="numeric"
              required
              className={inputClass}
              value={numPlayersInput}
              onChange={(e) => setNumPlayersInput(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="ageGroup"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Age group
            </label>
            <select
              id="ageGroup"
              required
              className={inputClass}
              value={form.ageGroup}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  ageGroup: e.target.value as AgeGroup,
                }))
              }
            >
              {AGE_GROUPS.map((group) => (
                <option key={group.value} value={group.value}>
                  {group.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="sessionLength"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Session length
            </label>
            <select
              id="sessionLength"
              required
              className={inputClass}
              value={form.sessionLength}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  sessionLength: Number(e.target.value),
                }))
              }
            >
              {SESSION_LENGTHS.map((length) => (
                <option key={length} value={length}>
                  {length} minutes
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="focusSkill"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Extra emphasis
            </label>
            <p className="mb-1.5 text-xs text-gray-500">
              All fundamentals are included; this skill gets more attention.
            </p>
            <select
              id="focusSkill"
              required
              className={inputClass}
              value={form.focusSkill}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  focusSkill: e.target.value as FocusSkill,
                }))
              }
            >
              {FOCUS_SKILLS.map((skill) => (
                <option key={skill.value} value={skill.value}>
                  {skill.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset>
          <legend className="mb-3 text-sm font-medium text-gray-700">
            Equipment available
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {EQUIPMENT_OPTIONS.map((item) => (
              <label
                key={item.value}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  checked={form.equipment.includes(item.value)}
                  onChange={() => toggleEquipment(item.value)}
                  className="h-4 w-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                />
                <span className="text-sm text-gray-700">{item.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
        >
          {loading ? "Generating plan…" : "Generate Practice Plan"}
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {plan && lastRequest && (
        <div className="space-y-6 border-t border-gray-200 pt-8">
          <PracticePlanDisplay
            plan={plan}
            emphasisSkill={lastRequest.focusSkill}
          />
          <SavePlanPanel plan={plan} request={lastRequest} />
        </div>
      )}
    </div>
  );
}
