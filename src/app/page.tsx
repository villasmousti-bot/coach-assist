import Header from "@/components/Header";
import PracticePlanForm from "@/components/PracticePlanForm";

export default function Home() {
  return (
    <div className="min-h-full bg-gray-50">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Build a practice plan in seconds
          </h2>
          <p className="mt-2 text-gray-600">
            Tell us about your team and we&apos;ll generate an age-appropriate
            session tailored to your focus skill and equipment.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <PracticePlanForm />
        </div>
      </main>
    </div>
  );
}
