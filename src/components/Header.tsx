import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-lg font-bold text-white"
            aria-hidden="true"
          >
            CA
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Coach<span className="text-orange-500">Assist</span>
            </h1>
            <p className="text-sm text-gray-500">
              Youth basketball practice planning
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link
            href="/"
            className="text-gray-600 transition-colors hover:text-orange-600"
          >
            Generate
          </Link>
          <Link
            href="/saved-plans"
            className="text-gray-600 transition-colors hover:text-orange-600"
          >
            Saved Plans
          </Link>
        </nav>
      </div>
    </header>
  );
}
