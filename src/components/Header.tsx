export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4 sm:px-6">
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
      </div>
    </header>
  );
}
