import { getPhoneNumber, getPlaceName } from '../utils/places';

function PlacesTable({ emptyText, hasSearched, loading, places }) {
  if (loading) {
    return (
      <div className="overflow-hidden rounded-md border border-zinc-200 bg-white">
        {Array.from({ length: 7 }).map((_, index) => (
          <div
            key={index}
            className="h-14 animate-pulse border-b border-zinc-100 bg-white last:border-b-0"
          />
        ))}
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div className="rounded-md border border-dashed border-zinc-300 bg-white px-6 py-12 text-center text-zinc-600">
        Run a search to fill the table.
      </div>
    );
  }

  if (!places.length) {
    return (
      <div className="rounded-md border border-zinc-200 bg-white px-6 py-12 text-center text-zinc-600">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-md border border-zinc-200 bg-white">
      <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
        <thead className="bg-zinc-100 text-xs uppercase tracking-wide text-zinc-600">
          <tr>
            <th className="px-4 py-3 font-semibold">Name</th>
            <th className="px-4 py-3 font-semibold">Website</th>
            <th className="px-4 py-3 font-semibold">Phone</th>
            <th className="px-4 py-3 font-semibold">Email</th>
            <th className="px-4 py-3 font-semibold">Address</th>
            <th className="px-4 py-3 font-semibold">Maps</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {places.map((place) => (
            <tr key={place.id || getPlaceName(place)} className="align-top">
              <td className="max-w-64 px-4 py-3 font-semibold text-zinc-950">
                {getPlaceName(place)}
              </td>
              <td className="max-w-64 px-4 py-3">
                {place.websiteUri ? (
                  <a
                    href={place.websiteUri}
                    target="_blank"
                    rel="noreferrer"
                    className="break-all font-medium text-teal-700 hover:text-teal-900"
                  >
                    {place.websiteUri}
                  </a>
                ) : (
                  <span className="font-medium text-red-600">No website</span>
                )}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-zinc-700">
                {getPhoneNumber(place) || 'Not listed'}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-zinc-500">
                Not provided
              </td>
              <td className="min-w-72 px-4 py-3 text-zinc-700">
                {place.formattedAddress || 'Not listed'}
              </td>
              <td className="whitespace-nowrap px-4 py-3">
                {place.googleMapsUri ? (
                  <a
                    href={place.googleMapsUri}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-950"
                  >
                    Open
                  </a>
                ) : (
                  'Not listed'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PlacesTable;
