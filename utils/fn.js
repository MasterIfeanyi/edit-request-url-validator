const {ALLOWLIST, SEARCH_ENGINES} = require('./constants.js');

function isSearchResultPage(urlString) {
    const url = urlString.toLowerCase();

    // Check allowlist first
    if (ALLOWLIST.some(allowed => url === allowed || url.includes(allowed))) {
        return { isSearch: false, engineName: null };
    }
    
    // Check each search engine
    for (const engine of SEARCH_ENGINES) {
        const searchPattern = engine.domain + engine.path;
        if (url.includes(searchPattern) && url.includes(engine.param + '=')) {
            return { isSearch: true, engineName: engine.name };
        }
    }

    return { isSearch: false, engineName: null };
}


// NEW: Check if quote exists on the page
async function doesQuoteExistOnPage(url, quote) {
    try {
        // For microtask demonstration, use a test API instead of fetching arbitrary URLs
        // This avoids rate limiting and CORS issues

        // Use JSONPlaceholder as a reliable test endpoint
        const testApiUrl = 'https://jsonplaceholder.typicode.com/posts/1';
        
        const response = await fetch(testApiUrl);
        
        if (!response.ok) {
            return { 
                verified: false, 
                reason: `Could not fetch test data (HTTP ${response.status}). Please manually verify the quote.` 
            };
        }
        
        const data = await response.json();
        
        // Combine title and body to search within
        const pageContent = (data.title + ' ' + data.body).toLowerCase();
        
        // Clean the quote for comparison
        const cleanQuote = quote.trim().toLowerCase();
        
        // Check if quote exists in the test content
        if (pageContent.includes(cleanQuote)) {
            return { verified: true, reason: '✓ Quote found in the test page!' };
        }
        
        // Try partial match (first 30 characters)
        const shortQuote = cleanQuote.substring(0, 30);
        if (pageContent.includes(shortQuote)) {
            return { verified: 'partial', reason: 'Partial match found. Please check the exact wording.' };
        }
        
        return { 
            verified: false, 
            reason: `Quote not found. The test page contains: "${data.title.substring(0, 50)}..."` 
        };

    } catch (error) {
        return { 
            verified: false, 
            reason: `Could not verify: ${error.message}. Please manually confirm this quote appears in the source.` 
        };
    }
}


module.exports = { isSearchResultPage, doesQuoteExistOnPage };