import { useMemo, useState } from 'react';
import PageToolbar from './PageToolbar';
import PlacesTable from './PlacesTable';
import SearchControls from './SearchControls';
import usePlacesSearch from '../hooks/usePlacesSearch';
import { exportPlacesCsv } from '../utils/exportPlaces';
import { hasWebsite } from '../utils/places';

const BUSINESS_TYPES = [
  { label: 'Restaurants', query: 'restaurants in Prishtina, Kosovo' },
  { label: 'Boutiques', query: 'boutiques in Prishtina, Kosovo' },
  { label: 'Beauty salons', query: 'beauty salons in Prishtina, Kosovo' },
  { label: 'Gyms', query: 'gyms in Prishtina, Kosovo' },
  { label: 'Dental clinics', query: 'dental clinics in Prishtina, Kosovo' },
  { label: 'Pharmacies', query: 'pharmacies in Prishtina, Kosovo' },
];

function BusinessSearch() {
  const [selectedType, setSelectedType] = useState(BUSINESS_TYPES[0].label);
  const [onlyWithoutWebsite, setOnlyWithoutWebsite] = useState(true);
  const {
    query,
    setQuery,
    places,
    nextPageToken,
    loading,
    loadingMore,
    error,
    hasSearched,
    resultCount,
    search,
    loadMore,
  } = usePlacesSearch(BUSINESS_TYPES[0].query);

  const filteredPlaces = useMemo(() => {
    if (!onlyWithoutWebsite) return places;
    return places.filter((place) => !hasWebsite(place));
  }, [onlyWithoutWebsite, places]);

  function handleTypeChange(event) {
    const nextType = BUSINESS_TYPES.find((type) => type.label === event.target.value);
    if (!nextType) return;

    setSelectedType(nextType.label);
    setQuery(nextType.query);
  }

  function searchAllKosovoBusinesses() {
    const nextQuery = query.replace('Prishtina, Kosovo', 'Kosovo');
    setQuery(nextQuery);
    search(nextQuery);
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-zinc-950">Other businesses</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-600">
          Search restaurants, boutiques, salons, gyms, pharmacies, and more. Use the website filter to find businesses that may need a website.
        </p>
      </div>

      <div className="mb-4 grid gap-3 lg:grid-cols-[260px_1fr]">
        <label>
          <span className="mb-2 block text-sm font-semibold text-zinc-700">Business type</span>
          <select
            value={selectedType}
            onChange={handleTypeChange}
            className="h-12 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm text-zinc-950 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
          >
            {BUSINESS_TYPES.map((type) => (
              <option key={type.label} value={type.label}>
                {type.label}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-end">
          <label className="flex h-12 w-full items-center gap-3 rounded-md border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-800">
            <input
              type="checkbox"
              checked={onlyWithoutWebsite}
              onChange={(event) => setOnlyWithoutWebsite(event.target.checked)}
              className="h-4 w-4 rounded border-zinc-300 text-teal-700 focus:ring-teal-600"
            />
            Show only businesses without a website
          </label>
        </div>
      </div>

      <div className="mb-7">
        <SearchControls
          query={query}
          loading={loading}
          primaryLabel="Search businesses"
          secondaryLabel="All Kosovo"
          onQueryChange={setQuery}
          onSearch={() => search()}
          onSecondarySearch={searchAllKosovoBusinesses}
        />
      </div>

      <PageToolbar
        canExport={filteredPlaces.length > 0}
        exportLabel="Export businesses"
        loadingMore={loadingMore}
        nextPageToken={nextPageToken}
        onExport={() => exportPlacesCsv('kosovo-businesses.csv', filteredPlaces)}
        onLoadMore={loadMore}
        resultLabel={
          hasSearched
            ? `${filteredPlaces.length} shown from ${resultCount} business${resultCount === 1 ? '' : 'es'}`
            : 'Choose a category or type any business search.'
        }
      />

      {error && (
        <div className="mb-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <PlacesTable
        emptyText="No businesses match the current filters."
        hasSearched={hasSearched}
        loading={loading}
        places={filteredPlaces}
      />
    </section>
  );
}

export default BusinessSearch;
