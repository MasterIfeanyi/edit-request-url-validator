// Configuration
const SEARCH_ENGINES = [
    { domain: 'google.com', path: '/search', param: 'q', name: 'Google' },
    { domain: 'google.com', path: '/webhp', param: 'q', name: 'Google' },
    { domain: 'bing.com', path: '/search', param: 'q', name: 'Bing' },
    { domain: 'duckduckgo.com', path: '/', param: 'q', name: 'DuckDuckGo' },
    { domain: 'yahoo.com', path: '/search', param: 'p', name: 'Yahoo' },
    { domain: 'yandex.com', path: '/search', param: 'text', name: 'Yandex' },
    { domain: 'ecosia.org', path: '/search', param: 'q', name: 'Ecosia' }
];


const ALLOWLIST = [
    'https://www.google.com/search/howsearchworks/',
    'https://www.google.com/search/how-search-works/'
];


module.exports = {
    SEARCH_ENGINES, ALLOWLIST
}