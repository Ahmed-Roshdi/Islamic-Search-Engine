// Define the whitelist of trusted Islamic domains
const TRUSTED_DOMAINS = [
    "islamqa.info",
    "dorar.net",
    "islamweb.net",
    "binbaz.org.sa"
];

// Initialize event listeners once the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');

    // Listen for 'Enter' key press in the input field
    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            executeSearch();
        }
    });

    // Listen for click on the search button
    searchButton.addEventListener('click', executeSearch);
});

function executeSearch() {
    const searchInput = document.getElementById('searchInput');
    const queryInput = searchInput.value.trim();
    
    if (!queryInput) return;

    // Build the advanced query with site operators
    const siteQuery = TRUSTED_DOMAINS.map(domain => `site:${domain}`).join(' OR ');
    const finalQuery = `(${siteQuery}) ${queryInput}`;
    
    // Target a privacy-respecting search engine (DuckDuckGo)
    const searchEngineUrl = "https://duckduckgo.com/";
    
    // Construct the final URL and redirect the user
    const redirectUrl = `${searchEngineUrl}?q=${encodeURIComponent(finalQuery )}`;
    
    // Open results in a new tab
    window.open(redirectUrl, '_blank');
}
