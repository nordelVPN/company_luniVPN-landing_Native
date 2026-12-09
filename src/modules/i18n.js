const dictionaries = require('../data/locales.json');
const enhanceLanguageSelect = require('./language-picker');
require('./privacy-consent');
require('./social-auth');

const fallback = 'en';
const storageKey = 'lunivpn-language';
const owns = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
const boundSelects = new WeakSet();
let language = fallback;

function format(template, params) {
  if (!params || typeof template !== 'string') return template;
  return template.replace(/\{(\w+)\}/g, (_, key) => (
    owns(params, key) && params[key] !== undefined && params[key] !== null ? String(params[key]) : ''
  ));
}

function t(key, params) {
  const lookup = (dictionary) => {
    if (owns(dictionary, key)) return dictionary[key];
    return key.split('.').reduce((entry, part) => (
      entry && owns(entry, part) ? entry[part] : null
    ), dictionary);
  };
  const value = lookup(dictionaries[language]) ?? lookup(dictionaries[fallback]);
  return typeof value === 'string' ? format(value, params) : null;
}

function getLanguage() {
  return language;
}

function translate(root = document) {
  if (!root || typeof root.querySelectorAll !== 'function') return;
  const attributes = ['aria-label', 'placeholder', 'title', 'content'];
  const selector = ['[data-i18n]', ...attributes.map((name) => '[data-i18n-' + name + ']')].join(',');
  const elements = [...root.querySelectorAll(selector)];
  if (root.matches && root.matches(selector)) elements.unshift(root);
  elements.forEach((element) => {
    if (element.hasAttribute('data-i18n')) {
      const value = t(element.dataset.i18n);
      if (value !== null) element.textContent = value;
    }
    attributes.forEach((attribute) => {
      const key = element.getAttribute('data-i18n-' + attribute);
      if (key) {
        const value = t(key);
        if (value !== null) element.setAttribute(attribute, value);
      }
    });
  });
}

function getInitialLanguage() {
  // Keep the English HTML if the loader already revealed it during a slow startup.
  if (document.documentElement.hasAttribute?.('data-page-boot-timeout')) return fallback;
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved !== null) return owns(dictionaries, saved) ? saved : fallback;
  } catch {
    return fallback;
  }
  const preferred = window.navigator?.language?.toLowerCase().split('-')[0];
  return owns(dictionaries, preferred) ? preferred : fallback;
}

function setLanguage(value, persist = true) {
  language = owns(dictionaries, value) ? value : fallback;
  if (typeof document !== 'undefined') {
    document.documentElement.lang = language;
    translate();
    document.querySelectorAll('[data-language-select]').forEach((select) => {
      select.value = language;
    });
  }
  if (persist) {
    try { window.localStorage.setItem(storageKey, language); } catch { /* Storage may be unavailable. */ }
  }
  if (typeof document !== 'undefined' && typeof window !== 'undefined' && typeof window.CustomEvent === 'function') {
    document.dispatchEvent(new window.CustomEvent('languagechange', { detail: { language } }));
  }
}

function initI18n(root = document) {
  if (!root || typeof root.querySelectorAll !== 'function') return;
  root.querySelectorAll('[data-language-select]').forEach((select) => {
    if (boundSelects.has(select)) return;
    boundSelects.add(select);
    select.replaceChildren();
    Object.keys(dictionaries).forEach((code) => {
      const option = document.createElement('option');
      option.value = code;
      option.textContent = dictionaries[code]['language.name'] || code.toUpperCase();
      select.appendChild(option);
    });
    enhanceLanguageSelect(select);
    select.addEventListener('change', () => setLanguage(select.value));
  });

  setLanguage(getInitialLanguage(), false);
}

module.exports = { t, translate, setLanguage, getLanguage, initI18n };
