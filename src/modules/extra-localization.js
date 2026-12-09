require('../styles/luni-downloads.css');
const { translations: messages, aliases, aliasKeys } = require('../data/extra-locales');
const dictionaries = __LUNI_EXTRA_DICTIONARY__;
const literalAliases = new Map([
  ['Мы на завершающей стадии разработки', 'We’re in the final stage of development'],
  ['SECURITY', 'Security'],
  ['DEVICES', 'Devices'],
  ['VPN ACCESS', 'VPN access'],
]);
const downloadPlatform = /^(?:Download|Скачать) (Windows \(EXE\)|macOS \(DMG\)|Android \(APK\)|Linux \(DEB\))$/;
const downloadDescriptors = new Map([
  ['Windows 10 and 11 · x64', ['Windows 10', '11 · x64']],
  ['Apple Silicon and Intel', ['Apple Silicon', 'Intel']],
  ['iPhone, iPad, and Apple TV', ['iPhone, iPad', 'Apple TV']],
  ['Debian and Ubuntu · amd64', ['Debian', 'Ubuntu · amd64']],
]);
const downloads = '#downloads, #app-downloads, [data-vpns-downloads], .vpns-downloads';
const attributes = ['aria-label', 'alt', 'placeholder', 'title', 'content'];
const translateAttribute = attributes.map(attribute => '[' + attribute + ']').join(',');
const originalText = new WeakMap();
const originalAttributes = new WeakMap();

function lookup(language, key) {
  const dictionary = dictionaries[language] || dictionaries.en;
  return dictionary[key];
}

function normalize(text) {
  return text.trim().replace(/\s+/g, ' ');
}

const russianDownloads = new Map([
  ['Windows 10 и 11 · x64', 'Windows 10 and 11 · x64'],
  ['Apple Silicon и Intel', 'Apple Silicon and Intel'],
  ['iPhone, iPad и Apple TV', 'iPhone, iPad, and Apple TV'],
  ['Debian и Ubuntu · amd64', 'Debian and Ubuntu · amd64'],
  ...[...messages.entries()].filter(([english]) => [
    'APPS & DOWNLOADS', 'on your devices.', 'Phones and Android TV',
    'Browser extensions', '↓ Download', 'Open your account',
  ].includes(english) || english.startsWith('Choose your platform')).map(([english, values]) => [values.ru, english]),
]);

function translateLiteral(value, language, isDownload) {
  const normalized = normalize(value);
  let english = literalAliases.get(normalized) || normalized;
  if (isDownload) english = russianDownloads.get(english) || english;
  const platform = isDownload && english.match(downloadPlatform)?.[1];
  if (platform) return messages.get('Download {platform}')[language].replace('{platform}', platform);

  const descriptor = isDownload && downloadDescriptors.get(english);
  if (descriptor && language !== 'en') return descriptor.join(' ' + lookup(language, 'auth.consentAnd') + ' ');

  const translated = messages.get(english)?.[language] ?? (Object.hasOwn(aliases, english) ? lookup(language, aliases[english]) : undefined);
  if (!translated) return null;
  return normalized === normalized.toUpperCase() && normalized !== normalized.toLowerCase()
    ? translated.toLocaleUpperCase(language)
    : translated;
}

// Keep the original value across language changes. A different value written by
// the account or download renderer becomes the new source on the next pass.
function translateValue(current, previous, translate) {
  const original = current === previous?.translated ? previous.original : current;
  const value = translate(original);
  return value == null ? null : { original, translated: value };
}

function translatePage() {
  const language = dictionaries[document.documentElement.lang] ? document.documentElement.lang : 'en';
  document.querySelectorAll('[data-i18n], [data-i18n-content]').forEach(element => {
    const key = element.dataset.i18n || element.dataset.i18nContent;
    if (!Object.hasOwn(aliasKeys, key)) return;
    const value = lookup(language, aliasKeys[key]);
    if (typeof value !== 'string') return;
    if (element.tagName === 'META') {
      if (language !== 'en') element.content = value;
      else {
        const original = originalAttributes.get(element)?.initialContent;
        if (original) element.content = original;
      }
    } else {
      const label = element.tagName === 'TITLE' ? value + ' — LuniVPN' : value;
      if (element.textContent !== label) element.textContent = label;
    }
  });

  const content = document.querySelector('main');
  if (content) {
    const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode;
      const element = text.parentElement;
      if (!element || element.closest('[data-i18n], script, style, svg, select, code, textarea, [data-profile-name], [data-profile-email], [data-client-display-name], [data-session-user], [data-server-name]')) continue;
      const isDownload = Boolean(element.closest(downloads));
      if (!isDownload && element.closest('tbody tr') && !element.matches('td[colspan]')) continue;
      const result = translateValue(text.data, originalText.get(text), original => {
        const value = translateLiteral(original, language, isDownload);
        if (!value) return null;
        return original.replace(/\S(?:[\s\S]*\S)?/, () => value);
      });
      if (!result) continue;
      originalText.set(text, result);
      if (text.data !== result.translated) text.data = result.translated;
    }
  }

  document.querySelectorAll(translateAttribute).forEach(element => {
    const isDownload = Boolean(element.closest(downloads));
    const previous = originalAttributes.get(element) || {};
    for (const attr of attributes) {
      const current = element.getAttribute(attr);
      if (!current || element.hasAttribute('data-i18n-' + attr)) continue;
      const result = translateValue(current, previous[attr], original => translateLiteral(original, language, isDownload));
      if (!result) continue;
      previous[attr] = result;
      if (current !== result.translated) element.setAttribute(attr, result.translated);
    }
    originalAttributes.set(element, previous);
  });

  document.querySelectorAll('.account-development-notice strong').forEach(element => {
    const russian = element.classList.contains('account-development-notice__ru');
    element.lang = language;
    element.hidden = russian;
    if (element.classList.contains('account-development-notice__en')) {
      // The deployed EN/RU banner has a legacy stylesheet keyed to the old classes.
      element.classList.remove('account-development-notice__en');
      element.dataset.developmentNoticeMessage = '';
    }
    if (russian) element.style.display = 'none';
  });
}

function highlightPlatformDownload() {
  const agent = navigator.userAgent;
  let platform = 'macos';
  if (/Android/i.test(agent)) platform = 'android';
  else if (/iPhone|iPad|iPod/i.test(agent) || (/Macintosh/i.test(agent) && navigator.maxTouchPoints > 1)) platform = 'ios';
  else if (/Windows/i.test(agent)) platform = 'windows';
  else if (/Linux/i.test(agent)) platform = 'linux';
  document.querySelector('[data-download-os="' + platform + '"]')?.classList.add('luni-downloads__action--primary');
}

function init() {
  highlightPlatformDownload();
  document.querySelectorAll('meta[data-i18n-content]').forEach(element => {
    originalAttributes.set(element, { initialContent: element.content });
  });
  const options = { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attributes };
  let queued = false;
  const observer = new MutationObserver(schedule);
  function refresh() {
    queued = false;
    observer.disconnect();
    translatePage();
    observer.observe(document.body, options);
  }
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(refresh);
  }
  document.addEventListener('languagechange', schedule);
  refresh();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();
