const SEARCH_URL = 'https://places.googleapis.com/v1/places:searchText';
const DETAILS_URL = 'https://places.googleapis.com/v1/places';
const API_KEY = process.env.REACT_APP_GOOGLE_PLACES_API_KEY;

const PLACE_FIELD_MASK = [
  'id',
  'displayName',
  'formattedAddress',
  'websiteUri',
  'googleMapsUri',
  'nationalPhoneNumber',
  'internationalPhoneNumber',
  'rating',
  'userRatingCount',
  'businessStatus',
].join(',');

const SEARCH_FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.formattedAddress',
  'places.websiteUri',
  'places.googleMapsUri',
  'places.nationalPhoneNumber',
  'places.internationalPhoneNumber',
  'places.rating',
  'places.userRatingCount',
  'places.businessStatus',
  'nextPageToken',
].join(',');

function requireApiKey() {
  if (!API_KEY) {
    throw new Error('Missing REACT_APP_GOOGLE_PLACES_API_KEY in your .env file.');
  }

  return API_KEY;
}

async function requestJson(url, options) {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data?.error?.message || 'Google Places request failed.';
    throw new Error(message);
  }

  return data;
}

export async function searchPlaces({ query, pageToken }) {
  const body = {
    textQuery: query,
    pageSize: 20,
    languageCode: 'en',
    regionCode: 'XK',
  };

  if (pageToken) {
    body.pageToken = pageToken;
  }

  return requestJson(SEARCH_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': requireApiKey(),
      'X-Goog-FieldMask': SEARCH_FIELD_MASK,
    },
    body: JSON.stringify(body),
  });
}

export async function getPlaceDetails(placeId) {
  return requestJson(`${DETAILS_URL}/${encodeURIComponent(placeId)}`, {
    headers: {
      'X-Goog-Api-Key': requireApiKey(),
      'X-Goog-FieldMask': PLACE_FIELD_MASK,
    },
  });
}

export const searchClinics = searchPlaces;
export const getClinicDetails = getPlaceDetails;
