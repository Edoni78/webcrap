import ClinicCard from './ClinicCard';

function ClinicList({ hasSearched, loading, places }) {
  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-44 animate-pulse rounded-md border border-zinc-200 bg-white"
          />
        ))}
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div className="rounded-md border border-dashed border-zinc-300 bg-white px-6 py-12 text-center text-zinc-600">
        Enter a search term and run the first clinic search.
      </div>
    );
  }

  if (!places.length) {
    return (
      <div className="rounded-md border border-zinc-200 bg-white px-6 py-12 text-center text-zinc-600">
        No clinics found for this search.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {places.map((place) => (
        <ClinicCard key={place.id || place.displayName?.text} place={place} />
      ))}
    </div>
  );
}

export default ClinicList;
