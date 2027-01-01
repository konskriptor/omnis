export const LIMBI = { ro: 'română', en: 'engleză', fr: 'franceză', de: 'germană', es: 'spaniolă', it: 'italiană' };
export const numeLimba = (l) => LIMBI[l] || l;
// Google Traducere deschide doar pagini web, nu si documente
export const traducere = (url, in_ = 'ro') => (/\.(pdf|docx?)(\?|$)/i.test(url) ? null : 'https://translate.google.com/translate?sl=auto&tl=' + in_ + '&u=' + encodeURIComponent(url));
