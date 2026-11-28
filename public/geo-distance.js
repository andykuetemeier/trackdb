const earthRadiusKm = 6371.0088;
const radians = (degrees) => degrees * Math.PI / 180;
const kilometersFormat = new Intl.NumberFormat('en', {
  style: 'unit',
  unit: 'kilometer',
  maximumFractionDigits: 1,
});
const metersFormat = new Intl.NumberFormat('en', {
  style: 'unit',
  unit: 'meter',
  maximumFractionDigits: 0,
});

export function distanceInKilometers(from, to) {
  const latitudeDifference = radians(to.lat - from.lat);
  const longitudeDifference = radians(to.lng - from.lng);
  const halfChord = Math.sin(latitudeDifference / 2) ** 2
    + Math.cos(radians(from.lat)) * Math.cos(radians(to.lat))
    * Math.sin(longitudeDifference / 2) ** 2;

  return 2 * earthRadiusKm * Math.asin(Math.sqrt(Math.min(1, halfChord)));
}

export function formatDistance(kilometers) {
  return kilometers < 1 ? metersFormat.format(kilometers * 1000) : kilometersFormat.format(kilometers);
}
