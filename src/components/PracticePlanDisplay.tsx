import type { Drill, DrillSkill, FocusSkill, PracticePlan } from "@/types/practice-plan";
import { DRILL_SKILLS } from "@/types/practice-plan";

function SkillTags({
  skills,
  emphasisSkill,
}: {
  skills: DrillSkill[];
  emphasisSkill: FocusSkill;
}) {
  if (!skills?.length) return null;

  const labelBySkill = Object.fromEntries(
    DRILL_SKILLS.map((s) => [s.value, s.label]),
  );

  return (
    <div className="mb-2 flex flex-wrap gap-1.5">
      {skills.map((skill) => {
        const isEmphasis = skill === emphasisSkill;
        return (
          <span
            key={skill}
            className={
              isEmphasis
                ? "rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700"
                : "rounded-full bg-gray-200 px-2 py-0.5 text-xs font-medium text-gray-600"
            }
          >
            {labelBySkill[skill] ?? skill}
          </span>
        );
      })}
    </div>
  );
}

function DrillSection({
  title,
  drills,
  emphasisSkill,
}: {
  title: string;
  drills: Drill[];
  emphasisSkill: FocusSkill;
}) {
  if (drills.length === 0) return null;

  return (
    <section>
      <h3 className="mb-3 text-lg font-semibold text-gray-900">{title}</h3>
      <div className="space-y-4">
        {drills.map((drill, index) => (
          <div
            key={`${drill.name}-${index}`}
            className="rounded-lg border border-gray-200 bg-gray-50 p-4"
          >
            <div className="mb-1 flex items-start justify-between gap-2">
              <h4 className="font-medium text-gray-900">{drill.name}</h4>
              <span className="shrink-0 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                {drill.duration} min
              </span>
            </div>
            <SkillTags skills={drill.skills ?? []} emphasisSkill={emphasisSkill} />
            <p className="mb-2 text-sm text-gray-600">{drill.description}</p>
            {drill.coachingTips.length > 0 && (
              <ul className="list-inside list-disc space-y-1 text-sm text-gray-500">
                {drill.coachingTips.map((tip, tipIndex) => (
                  <li key={tipIndex}>{tip}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function PracticePlanDisplay({
  plan,
  emphasisSkill,
  title = "Your Practice Plan",
}: {
  plan: PracticePlan;
  emphasisSkill: FocusSkill;
  title?: string;
}) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>

      <DrillSection
        title="Warm-up"
        drills={plan.warmup}
        emphasisSkill={emphasisSkill}
      />
      <DrillSection
        title="Main Drills"
        drills={plan.mainDrills}
        emphasisSkill={emphasisSkill}
      />
      <DrillSection
        title="Cool-down"
        drills={plan.cooldown}
        emphasisSkill={emphasisSkill}
      />

      {plan.notes && (
        <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
          <h3 className="mb-2 font-semibold text-orange-900">
            Coach&apos;s Notes
          </h3>
          <p className="text-sm text-orange-800">{plan.notes}</p>
        </div>
      )}
    </div>
  );
}
