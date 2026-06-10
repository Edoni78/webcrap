function AppShell({ activePage, onPageChange, children }) {
  const pages = [
    { id: 'clinics', label: 'Clinics' },
    { id: 'businesses', label: 'Other Businesses' },
  ];

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-950">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
                Google Places
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-zinc-950 sm:text-4xl">
                Kosovo business finder
              </h1>
            </div>

            <nav className="grid grid-cols-2 gap-2 rounded-md bg-zinc-100 p-1">
              {pages.map((page) => (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => onPageChange(page.id)}
                  className={`h-10 rounded px-4 text-sm font-semibold transition ${
                    activePage === page.id
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {page.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {children}
    </main>
  );
}

export default AppShell;
