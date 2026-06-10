function SearchControls({
  query,
  loading,
  primaryLabel = 'Search',
  secondaryLabel = 'All Kosovo',
  onQueryChange,
  onSearch,
  onSecondarySearch,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 lg:flex-row">
      <label className="flex-1">
        <span className="sr-only">Search query</span>
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="h-12 w-full rounded-md border border-zinc-300 bg-white px-4 text-base text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
          placeholder="medical clinics in Prishtina, Kosovo"
          type="search"
        />
      </label>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:w-auto">
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="h-12 rounded-md bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
        >
          {loading ? 'Searching...' : primaryLabel}
        </button>
        <button
          type="button"
          onClick={onSecondarySearch}
          disabled={loading}
          className="h-12 rounded-md border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-900 transition hover:border-zinc-400 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:text-zinc-400"
        >
          {secondaryLabel}
        </button>
      </div>
    </form>
  );
}

export default SearchControls;
