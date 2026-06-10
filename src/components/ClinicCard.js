function getClinicName(place) {
  return place.displayName?.text || 'Unnamed clinic';
}

function ClinicCard({ place }) {
  return (
    <article className="flex min-h-44 flex-col justify-between rounded-md border border-zinc-200 bg-white p-5 shadow-sm">
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-6 text-zinc-950">
            {getClinicName(place)}
          </h3>
          {place.businessStatus && (
            <span className="shrink-0 rounded bg-teal-50 px-2 py-1 text-xs font-semibold text-teal-700">
              {place.businessStatus.replaceAll('_', ' ')}
            </span>
          )}
        </div>

        {place.formattedAddress && (
          <p className="mt-3 text-sm leading-6 text-zinc-600">
            {place.formattedAddress}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-zinc-600">
          {place.nationalPhoneNumber && <span>{place.nationalPhoneNumber}</span>}
          {place.rating && (
            <span>
              {place.rating} rating
              {place.userRatingCount ? ` (${place.userRatingCount})` : ''}
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {place.websiteUri && (
          <a
            href={place.websiteUri}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-zinc-950 px-3 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800"
          >
            Website
          </a>
        )}
        {place.googleMapsUri && (
          <a
            href={place.googleMapsUri}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-zinc-300 px-3 py-2 text-sm font-semibold text-zinc-900 transition hover:border-zinc-400 hover:bg-zinc-100"
          >
            Google Maps
          </a>
        )}
      </div>
    </article>
  );
}

export default ClinicCard;
