import { distanceInKilometers, formatDistance } from './geo-distance.js';
import { loadTrackTemplate, renderTrack } from './track-card.js';

const mapElement = document.querySelector('#track-map');
const mapLoadPanel = document.querySelector('#map-load-panel');
const loadMapButton = document.querySelector('#load-map');
const unloadMapButton = document.querySelector('#unload-map');
const status = document.querySelector('#map-status');
const markerStatus = document.querySelector('#marker-status');
const locationButton = document.querySelector('#show-my-location');
const locationStatus = document.querySelector('#location-status');
const radiusControls = document.querySelector('#radius-controls');
const radiusSelect = document.querySelector('#search-radius');
const radiusStatus = document.querySelector('#radius-status');
const demoKeyStorageName = 'trackdb.mapsDemoKey';
const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
const isProduction = window.location.origin === 'https://trackdb.org';
const baseMapStyles = [
  { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', elementType: 'labels', stylers: [{ visibility: 'off' }] },
];
let currentLocation;

function createMapMarkerClass(OverlayView, LatLng, Point) {
  return class MapMarker extends OverlayView {
    constructor({ map, position, title, onClick }) {
      super();
      this.element = document.createElement(onClick ? 'button' : 'div');
      this.element.className = onClick ? 'map-pin map-pin-track' : 'map-pin map-pin-location';
      this.element.setAttribute('aria-label', title);
      this.element.title = title;

      if (onClick) {
        this.element.type = 'button';
        this.element.addEventListener('click', () => onClick(this));
        OverlayView.preventMapHitsAndGesturesFrom(this.element);
        this.set('anchorPoint', new Point(0, -26));
      } else {
        this.element.setAttribute('role', 'img');
      }

      this.setPosition(position);
      this.setMap(map);
    }

    onAdd() {
      const panes = this.getPanes();
      const pane = this.element.tagName === 'BUTTON' ? panes.overlayMouseTarget : panes.overlayLayer;
      pane.append(this.element);
    }

    draw() {
      const point = this.getProjection()?.fromLatLngToDivPixel(this.get('position'));
      if (point) {
        this.element.style.left = `${point.x}px`;
        this.element.style.top = `${point.y}px`;
      }
    }

    onRemove() {
      this.element.remove();
    }

    setPosition(position) {
      this.set('position', new LatLng(position));
      if (this.getMap()) this.draw();
    }
  };
}

function showStatus(message) {
  status.textContent = message;
}

function showMarkerStatus(message) {
  markerStatus.textContent = message;
}

function showLocationStatus(message) {
  locationStatus.textContent = message;
}

function showRadiusStatus(message) {
  radiusStatus.textContent = message;
}

function enableRadiusSearch(map, Circle, { markers, infoWindow, refreshPopupDistance }, isAuthorized) {
  let circle;

  function updateRadius() {
    if (!isAuthorized()) return;
    const radius = Number(radiusSelect.value);
    const active = Boolean(currentLocation && radius);
    let matches = 0;

    infoWindow.close();
    for (const { marker, position } of markers) {
      const visible = !active || distanceInKilometers(currentLocation, position) <= radius;
      const targetMap = visible ? map : null;
      if (marker.getMap() !== targetMap) marker.setMap(targetMap);
      if (visible) matches += 1;
    }

    if (!active) {
      circle?.setMap(null);
      showRadiusStatus('');
      return;
    }

    circle ??= new Circle({
      clickable: false,
      strokeColor: '#1a73e8',
      strokeWeight: 2,
      fillColor: '#1a73e8',
      fillOpacity: 0.08,
    });
    circle.setOptions({ center: currentLocation, map, radius: radius * 1000 });
    const bounds = circle.getBounds();
    if (bounds) map.fitBounds(bounds, 32);

    const label = matches === 1 ? '1 track' : `${matches} tracks`;
    showRadiusStatus(`${label} within ${radius} km.`);
  }

  radiusSelect.addEventListener('change', updateRadius);
  return (position) => {
    currentLocation = position;
    radiusControls.hidden = !currentLocation;
    if (radiusSelect.value) {
      updateRadius();
    } else {
      refreshPopupDistance();
    }
  };
}

function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10_000, maximumAge: 0 });
  });
}

function locationErrorMessage(error) {
  switch (error?.code) {
    case 1: return 'Location access was denied. Check your browser permissions to try again.';
    case 2: return 'Your location is unavailable. Please try again.';
    case 3: return 'Finding your location took too long. Please try again.';
    default: return 'Could not show your location. Please try again.';
  }
}

function enableLocationControl(map, MapMarker, isAuthorized, setSearchPosition) {
  if (!navigator.geolocation) {
    showLocationStatus('Location is unavailable in this browser.');
    return;
  }

  let locationMarker;
  locationButton.hidden = false;
  locationButton.addEventListener('click', async () => {
    if (locationButton.disabled || !isAuthorized()) return;

    locationButton.disabled = true;
    showLocationStatus('Finding your location…');
    try {
      const { coords } = await getCurrentPosition();
      if (!isAuthorized()) return;

      const position = { lat: coords.latitude, lng: coords.longitude };
      if (locationMarker) {
        locationMarker.setPosition(position);
      } else {
        locationMarker = new MapMarker({ map, position, title: 'Your location' });
      }

      map.panTo(position);
      if ((map.getZoom() ?? 0) < 13) map.setZoom(13);
      setSearchPosition?.(position);
      showLocationStatus('Your location is shown on the map.');
    } catch (error) {
      if (locationMarker) {
        locationMarker.setMap(null);
        locationMarker = undefined;
      }
      setSearchPosition?.(null);
      if (isAuthorized()) showLocationStatus(locationErrorMessage(error));
    } finally {
      locationButton.disabled = false;
    }
  });
}

function loadMaps(apiKey) {
  return new Promise((resolve, reject) => {
    const url = new URL('https://maps.googleapis.com/maps/api/js');
    url.search = new URLSearchParams({
      key: apiKey,
      loading: 'async',
      callback: 'trackdbMapsReady',
      v: 'quarterly',
      language: 'en',
      region: 'DE',
    });

    const script = document.createElement('script');
    script.src = url.href;
    script.async = true;
    const timer = window.setTimeout(() => reject(new Error('Google Maps timed out.')), 20_000);
    window.trackdbMapsReady = () => {
      window.clearTimeout(timer);
      resolve();
    };
    script.addEventListener('error', () => {
      window.clearTimeout(timer);
      reject(new Error('Google Maps could not be loaded.'));
    }, { once: true });
    document.head.append(script);
  });
}

async function showTrackMarkers(map, tracks, MapMarker, InfoWindow, LatLngBounds, isAuthorized) {
  const library = window.OpenLocationCode;
  const locations = [];
  for (const track of tracks) {
    if (typeof track.PLUSCODE !== 'string') continue;
    const code = track.PLUSCODE.trim().split(/\s+/, 1)[0];
    if (!library.isFull(code)) continue;

    const area = library.decode(code);
    locations.push({
      track,
      position: { lat: area.latitudeCenter, lng: area.longitudeCenter },
    });
  }

  if (!isAuthorized()) return;
  if (!locations.length) {
    showMarkerStatus(tracks.length ? 'Track markers require a full Plus Code.' : 'No tracks have been published yet.');
    return;
  }

  const trackTemplate = await loadTrackTemplate();
  if (!isAuthorized()) return;

  const bounds = new LatLngBounds();
  const infoWindow = new InfoWindow({ headerDisabled: true });
  const markers = [];
  let updatePopupDistance;
  for (const { track, position } of locations) {
    const marker = new MapMarker({
      map,
      position,
      title: track.NAME,
      onClick: (anchor) => {
        const article = renderTrack(track, trackTemplate);
        article.classList.add('track-popup');

        const title = article.querySelector('[data-track-title]');
        const heading = document.createElement('div');
        heading.className = 'track-popup-heading';
        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'track-popup-close';
        close.setAttribute('aria-label', 'Close track details');
        close.textContent = '×';
        const closePopup = () => {
          infoWindow.close();
          anchor.element.focus({ preventScroll: true });
        };
        close.addEventListener('click', closePopup);
        article.addEventListener('keydown', (event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          event.stopPropagation();
          closePopup();
        });
        title.replaceWith(heading);
        heading.append(title, close);

        const distance = document.createElement('p');
        distance.className = 'track-distance';
        heading.after(distance);
        updatePopupDistance = () => {
          distance.hidden = !currentLocation;
          distance.textContent = currentLocation
            ? `Straight-line distance: ${formatDistance(distanceInKilometers(currentLocation, position))}`
            : '';
        };
        updatePopupDistance();
        infoWindow.close();
        infoWindow.setOptions({
          ariaLabel: track.NAME,
          content: article,
          maxWidth: Math.min(480, Math.max(1, mapElement.clientWidth - 48)),
        });
        infoWindow.open({ map, anchor, shouldFocus: true });
      },
    });
    markers.push({ marker, position });
    bounds.extend(position);
  }

  const firstPosition = locations[0].position;
  if (locations.some(({ position }) => position.lat !== firstPosition.lat || position.lng !== firstPosition.lng)) {
    map.fitBounds(bounds, 48);
  } else {
    map.setCenter(firstPosition);
    map.setZoom(14);
  }

  showMarkerStatus(locations.length === tracks.length ? '' : 'Some tracks are missing a full Plus Code.');
  return { markers, infoWindow, refreshPopupDistance: () => updatePopupDistance?.() };
}

async function initializeMap(apiKey) {
  let authFailed = false;
  window.gm_authFailure = () => {
    authFailed = true;
    currentLocation = undefined;
    mapElement.hidden = true;
    locationButton.hidden = true;
    radiusControls.hidden = true;
    showLocationStatus('');
    showRadiusStatus('');
    showMarkerStatus('');
    showStatus(isLocal
      ? 'Google Maps rejected the Demo Key. Check the key and its website restrictions.'
      : 'Google Maps could not authorize the map. Please try again later.');
  };

  showStatus('Loading map…');
  try {
    const mapsReady = loadMaps(apiKey);
    const tracksReady = import('./track-data.js').then(({ trackData }) => trackData);
    // Handle early rejection while Maps loads. The marker step reports the error.
    void tracksReady.catch(() => {});

    await mapsReady;
    if (authFailed) return;

    const [{ Map, Circle, InfoWindow, OverlayView }, { LatLng, LatLngBounds, Point }] = await Promise.all([
      window.google.maps.importLibrary('maps'),
      window.google.maps.importLibrary('core'),
    ]);
    if (authFailed) return;

    const MapMarker = createMapMarkerClass(OverlayView, LatLng, Point);
    mapElement.hidden = false;
    const map = new Map(mapElement, {
      center: { lat: 51.1634, lng: 10.4477 },
      zoom: 6,
      renderingType: 'RASTER',
      mapTypeControl: false,
      clickableIcons: false,
      streetViewControl: false,
      styles: baseMapStyles,
    });
    if (!authFailed) {
      showStatus('');
      showMarkerStatus('Loading tracks…');
      let markerLayer;
      const isAuthorized = () => !authFailed;
      try {
        const tracks = await tracksReady;
        if (!isAuthorized()) return;
        markerLayer = await showTrackMarkers(map, tracks, MapMarker, InfoWindow, LatLngBounds, isAuthorized);
      } catch {
        if (!authFailed) showMarkerStatus('Could not load track markers. Reload the page to try again.');
      }
      if (!authFailed) {
        const setSearchPosition = markerLayer && enableRadiusSearch(map, Circle, markerLayer, isAuthorized);
        enableLocationControl(map, MapMarker, isAuthorized, setSearchPosition);
      }
    }
  } catch {
    mapElement.hidden = true;
    if (!authFailed) showStatus('The map could not be loaded. Reload the page to try again.');
  }
}

function startMapPage() {
  if (isProduction) {
    mapLoadPanel.hidden = false;
    unloadMapButton.addEventListener('click', () => window.location.reload());
    loadMapButton.addEventListener('click', async () => {
      showStatus('Loading map…');
      status.focus();
      mapLoadPanel.hidden = true;
      unloadMapButton.hidden = false;
      try {
        const { mapsApiKey } = await import('./maps-production.js');
        if (!mapsApiKey?.trim()) throw new Error('Missing Maps API key');
        await initializeMap(mapsApiKey.trim());
      } catch {
        showStatus('The map is currently unavailable. Please try again later.');
      }
    }, { once: true });
    return;
  }

  if (!isLocal) {
    showStatus('The map is available on trackdb.org.');
    return;
  }

  let demoKey;
  try {
    demoKey = sessionStorage.getItem(demoKeyStorageName)?.trim();
  } catch {
    showStatus('This browser tab does not allow access to session storage.');
    return;
  }
  if (!demoKey) {
    showStatus('No Google Maps Demo Key is stored in this tab. Open the tab where you saved it.');
    return;
  }
  void initializeMap(demoKey);
}

startMapPage();
