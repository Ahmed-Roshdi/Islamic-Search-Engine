// 1. Define domains for each category
const DOMAINS = {
    quran: [
        "quran.ksu.edu.sa",
        "tafsir.app",
        "surahquran.com"
    ],
    sunnah: [
        "sunnah.com",
        "dorar.net"
    ],
    books: [
        "shamela.ws",
        "waqfeya.net",
        "al-maktaba.org"
    ],
    fatwa: [
        "islamqa.info",
        "binbaz.org.sa",
        "islamweb.net"
    ],
    scholars: [
        "almunajjid.com",
        "alathar.net",
        "saaid.net"
    ]
};

// Generate the 'general' category by combining all domains
DOMAINS.general = [
    ...DOMAINS.quran,
    ...DOMAINS.sunnah,
    ...DOMAINS.books,
    ...DOMAINS.fatwa,
    ...DOMAINS.scholars
];

// 2. Define Search Engine Base URLs
const SEARCH_ENGINES = {
    duckduckgo: "https://duckduckgo.com/?q=",
    brave: "https://search.brave.com/search?q=",
    startpage: "https://www.startpage.com/sp/search?query="
};

// 3. Initialize Event Listeners
document.addEventListener('DOMContentLoaded', ( ) => {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');

    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            executeSearch();
        }
    });

    searchButton.addEventListener('click', executeSearch);
});

// 4. Core Search Logic
function executeSearch() {
    const searchInput = document.getElementById('searchInput');
    const categorySelect = document.getElementById('categorySelect');
    const engineSelect = document.getElementById('engineSelect');
    
    const queryInput = searchInput.value.trim();
    if (!queryInput) return;

    // Get selected category domains
    const selectedCategory = categorySelect.value;
    const targetDomains = DOMAINS[selectedCategory];

    // Build the site query string
    const siteQuery = targetDomains.map(domain => `site:${domain}`).join(' OR ');
    const finalQuery = `(${siteQuery}) ${queryInput}`;
    
    // Get selected search engine URL
    const selectedEngine = engineSelect.value;
    const searchEngineBaseUrl = SEARCH_ENGINES[selectedEngine];
    
    // Construct final URL and redirect
    const redirectUrl = `${searchEngineBaseUrl}${encodeURIComponent(finalQuery)}`;
    window.open(redirectUrl, '_blank');
}
