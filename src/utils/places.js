export function getPlaceName(place) {
  return place.displayName?.text || 'Unnamed business';
}

export function getPhoneNumber(place) {
  return place.nationalPhoneNumber || place.internationalPhoneNumber || '';
}

export function hasWebsite(place) {
  return Boolean(place.websiteUri);
}

export function mergeById(currentPlaces, newPlaces) {
  const byId = new Map(currentPlaces.map((place) => [place.id, place]));

  newPlaces.forEach((place) => {
    if (place.id) {
      byId.set(place.id, { ...byId.get(place.id), ...place });
    }
  });

  return Array.from(byId.values());
}
