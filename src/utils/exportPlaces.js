import { getPhoneNumber, getPlaceName } from './places';

function csvValue(value) {
  const text = value === undefined || value === null ? '' : String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

export function exportPlacesCsv(filename, places) {
  const rows = places.map((place) => ({
    Name: getPlaceName(place),
    Website: place.websiteUri || '',
    Phone: getPhoneNumber(place),
    Email: '',
    Address: place.formattedAddress || '',
    'Google Maps': place.googleMapsUri || '',
    Rating: place.rating || '',
    Reviews: place.userRatingCount || '',
    Status: place.businessStatus || '',
  }));

  const headers = [
    'Name',
    'Website',
    'Phone',
    'Email',
    'Address',
    'Google Maps',
    'Rating',
    'Reviews',
    'Status',
  ];
  const csv = [
    headers.join(','),
    ...rows.map((row) => headers.map((header) => csvValue(row[header])).join(',')),
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
