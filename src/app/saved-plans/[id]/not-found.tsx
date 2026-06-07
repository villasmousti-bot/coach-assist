import Link from "next/link";
import Header from "@/components/Header";

export default function SavedPlanNotFound() {
  return (
    <div className="min-h-full bg-gray-50">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10 text-center sm:px-6">
        <h2 className="text-2xl font-bold text-gray-900">Plan not found</h2>
        <p className="mt-2 text-gray-600">
          This saved plan may have been deleted or the link is incorrect.
        </p>
        <Link
          href="/saved-plans"
          className="mt-6 inline-block text-sm font-medium text-orange-600 hover:text-orange-700"
        >
          ← Back to saved plans
        </Link>
      </main>
    </div>
  );
}
