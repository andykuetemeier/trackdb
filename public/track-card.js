const socialFields = ['FACEBOOK', 'INSTAGRAM', 'THREADS', 'WHATSAPP'];

export async function loadTrackTemplate() {
  const response = await fetch('/track-card.html');
  if (!response.ok) throw new Error('Track card template is unavailable.');

  const fragment = new DOMParser().parseFromString(await response.text(), 'text/html');
  const template = fragment.querySelector('#track-template');
  if (!template?.content.firstElementChild) throw new Error('Track card template is missing.');
  return template;
}

function setWebLink(link, value) {
  const url = URL.parse(value ?? '');
  if (url?.protocol !== 'https:' && url?.protocol !== 'http:') {
    return false;
  }

  link.href = url.href;
  return true;
}

export function renderTrack(track, trackTemplate) {
  const article = trackTemplate.content.firstElementChild.cloneNode(true);
  const locality = `${track.POSTALCODE} ${track.CITY}`;
  const title = `${locality} · ${track.NAME}`;
  article.id = `track-${track.UID}`;
  article.querySelector('[data-track-title]').textContent = title;
  article.querySelector('[data-track-locality]').textContent = locality;
  const reportLink = article.querySelector('[data-report-track]');
  reportLink.href = `/report?track=${encodeURIComponent(track.UID)}`;
  reportLink.setAttribute('aria-label', `Report a problem with ${track.NAME}`);

  for (const field of ['TYPE', 'ENVIRONMENT', 'SURFACE', 'PLUSCODE', 'ORGANISATION']) {
    article.querySelector(`[data-field="${field}"]`).textContent = track[field];
  }

  const street = article.querySelector('[data-field="STREET"]');
  street.textContent = track.STREET?.trim() ?? '';
  street.hidden = !street.textContent;

  const website = article.querySelector('[data-field="WEB"]');
  if (setWebLink(website, track.WEB)) {
    website.textContent = track.WEB.replace(/^https?:\/\//i, '').replace(/\/$/, '');
  } else {
    article.querySelector('[data-website]').remove();
  }

  const email = article.querySelector('[data-field="MAIL"]');
  email.href = `mailto:${encodeURIComponent(track.MAIL).replaceAll('%40', '@')}`;
  email.textContent = track.MAIL;

  const socialLinks = article.querySelector('[data-social-links]');
  for (const field of socialFields) {
    const link = socialLinks.querySelector(`[data-field="${field}"]`);
    if (!setWebLink(link, track[field])) {
      link.parentElement.remove();
    }
  }

  if (socialLinks.childElementCount === 0) {
    article.querySelector('[data-social-heading]').remove();
    socialLinks.remove();
  }

  return article;
}
