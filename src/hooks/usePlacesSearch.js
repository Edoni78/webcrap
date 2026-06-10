import { useMemo, useState } from 'react';
import { getPlaceDetails, searchPlaces } from '../services/googlePlaces';
import { mergeById } from '../utils/places';

function usePlacesSearch(initialQuery) {
  const [query, setQuery] = useState(initialQuery);
  const [places, setPlaces] = useState([]);
  const [nextPageToken, setNextPageToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const resultCount = useMemo(() => places.length, [places]);

  async function enrichMissingWebsites(foundPlaces) {
    const detailResults = await Promise.allSettled(
      foundPlaces
        .filter((place) => place.id && !place.websiteUri)
        .map((place) => getPlaceDetails(place.id)),
    );

    const details = detailResults
      .filter((result) => result.status === 'fulfilled')
      .map((result) => result.value);

    return mergeById(foundPlaces, details);
  }

  async function search(nextQuery = query) {
    setLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const data = await searchPlaces({ query: nextQuery });
      const enrichedPlaces = await enrichMissingWebsites(data.places || []);
      setPlaces(enrichedPlaces);
      setNextPageToken(data.nextPageToken || '');
    } catch (err) {
      setPlaces([]);
      setNextPageToken('');
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadMore() {
    if (!nextPageToken) return;

    setLoadingMore(true);
    setError('');

    try {
      const data = await searchPlaces({ query, pageToken: nextPageToken });
      const enrichedPlaces = await enrichMissingWebsites(data.places || []);
      setPlaces((currentPlaces) => mergeById(currentPlaces, enrichedPlaces));
      setNextPageToken(data.nextPageToken || '');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingMore(false);
    }
  }

  return {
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
  };
}

export default usePlacesSearch;
