import { loadTrackTemplate, renderTrack } from './track-card.js';
import { trackData } from './track-data.js';

const form = document.querySelector('#track-filters');
const resultCount = document.querySelector('#result-count');
const searchControls = document.querySelector('#search-controls');
const emptyResults = document.querySelector('#empty-results');
const directory = document.querySelector('main');
const directoryStatus = document.querySelector('#directory-status');
const filters = ['TYPE', 'SURFACE', 'ENVIRONMENT'];

function normalize(text) {
  return text
    .toLocaleLowerCase('de')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replaceAll('ß', 'ss');
}

function getSearchText(title) {
  const transliterated = title.normalize('NFC').toLocaleLowerCase('de')
    .replaceAll('ä', 'ae')
    .replaceAll('ö', 'oe')
    .replaceAll('ü', 'ue');
  return normalize(`${title} ${transliterated}`);
}

const groups = new Map();
function renderDirectory(tracks, trackTemplate) {
  const sections = document.createDocumentFragment();
  for (const track of tracks) {
    const prefix = track.POSTALCODE.slice(0, 2);
    if (!groups.has(prefix)) {
      const section = document.createElement('section');
      const heading = document.createElement('h2');
      heading.id = `zip-${prefix}`;
      heading.textContent = `ZIP ${prefix}…`;
      section.setAttribute('aria-labelledby', heading.id);
      section.append(heading);
      sections.append(section);
      groups.set(prefix, { section, tracks: [] });
    }

    const group = groups.get(prefix);
    const article = renderTrack(track, trackTemplate);
    const searchText = getSearchText(article.querySelector('[data-track-title]').textContent);
    group.tracks.push({ article, track, searchText });
    group.section.append(article);
  }
  directory.append(sections);
}

function updateResults() {
  const terms = normalize(form.elements.query.value).split(/\s+/).filter(Boolean);
  const selectedFilters = filters
    .map((name) => [name, form.elements[name].value])
    .filter(([, value]) => value);

  let count = 0;
  for (const { section, tracks } of groups.values()) {
    let groupCount = 0;
    for (const { article, track, searchText } of tracks) {
      const matches = terms.every((term) => searchText.includes(term))
        && selectedFilters.every(([name, value]) => track[name] === value);

      article.hidden = !matches;
      if (matches) {
        groupCount += 1;
      }
    }

    section.hidden = groupCount === 0;
    count += groupCount;
  }

  const countMessage = count === 1 ? '1 track' : `${count} tracks`;
  if (resultCount.textContent !== countMessage) resultCount.textContent = countMessage;
  emptyResults.hidden = count !== 0;
}

async function loadDirectory() {
  directoryStatus.textContent = 'Loading tracks…';

  try {
    const [tracks, trackTemplate] = await Promise.all([trackData, loadTrackTemplate()]);
    if (tracks.length === 0) {
      directoryStatus.textContent = 'No tracks have been published yet.';
      return;
    }

    renderDirectory(tracks, trackTemplate);
    form.addEventListener('input', updateResults);
    form.addEventListener('submit', (event) => event.preventDefault());
    form.addEventListener('reset', () => requestAnimationFrame(updateResults));
    window.addEventListener('pageshow', updateResults);
    updateResults();
    searchControls.hidden = false;
    directoryStatus.textContent = '';
    if (window.location.hash.startsWith('#track-')) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
  } catch (error) {
    console.error('Could not load the track directory.', error);
    directoryStatus.textContent = 'The directory could not be loaded. Reload the page to try again.';
  }
}

loadDirectory();
