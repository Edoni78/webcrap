import PageToolbar from './PageToolbar';
import PlacesTable from './PlacesTable';
import SearchControls from './SearchControls';
import usePlacesSearch from '../hooks/usePlacesSearch';
import { exportPlacesCsv } from '../utils/exportPlaces';

const DEFAULT_QUERY = 'medical clinics in Prishtina, Kosovo';
const KOSOVO_QUERY = 'medical clinics in Kosovo';

function ClinicSearch() {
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
  } = usePlacesSearch(DEFAULT_QUERY);

  function searchAllKosovo() {
    setQuery(KOSOVO_QUERY);
    search(KOSOVO_QUERY);
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-zinc-950">Clinics</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-600">
          Search medical clinics and export names, websites, phones, emails, addresses, and Google Maps links. Google Places does not provide email addresses, so that column is ready for later enrichment.
        </p>
      </div>

      <div className="mb-7">
        <SearchControls
          query={query}
          loading={loading}
          primaryLabel="Search clinics"
          secondaryLabel="All Kosovo clinics"
          onQueryChange={setQuery}
          onSearch={() => search()}
          onSecondarySearch={searchAllKosovo}
        />
      </div>

      <PageToolbar
        canExport={places.length > 0}
        exportLabel="Export clinics"
        loadingMore={loadingMore}
        nextPageToken={nextPageToken}
        onExport={() => exportPlacesCsv('kosovo-clinics.csv', places)}
        onLoadMore={loadMore}
        resultLabel={
          hasSearched
            ? `${resultCount} clinic${resultCount === 1 ? '' : 's'} found`
            : 'Start with Prishtina or search all Kosovo.'
        }
      />

      {error && (
        <div className="mb-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <PlacesTable
        emptyText="No clinics found for this search."
        hasSearched={hasSearched}
        loading={loading}
        places={places}
      />
    </section>
  );
}

export default ClinicSearch;
