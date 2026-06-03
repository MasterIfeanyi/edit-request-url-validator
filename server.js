const express = require('express');
const cors = require('cors');
const {isSearchResultPage, doesQuoteExistOnPage} = require('./utils/fn')

const app = express();
const PORT = 3000;


// Middleware
app.use(cors()); // Allows your HTML form to call this API
app.use(express.json()); // Automatically parses JSON request bodies


// The URL validation function
function validateUrl(url) {

    // Check search engines (DRY!)
    const searchCheck = isSearchResultPage(url);
    if (searchCheck.isSearch) {
        return {
            valid: false,
            reason: `${searchCheck.engineName} search result pages are not reliable sources. Please provide the direct URL to the specific article or page.`
        };
    }
    
    // Check if URL has a valid protocol
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        return {
            valid: false,
            reason: 'URL must start with http:// or https://'
        };
    }

    // Check if URL has a domain (basic check)
    if (url.length < 10) {
        return {
            valid: false,
            reason: 'URL is too short to be valid'
        };
    }
    
    // All checks passed
    return {
        valid: true,
        reason: 'URL passed validation'
    };
}

// API Endpoint: POST /validate-url
app.post('/validate-url', async (req, res) => {
    const { url, quote } = req.body;
    
    if (!url) {
        return res.status(400).json({ error: 'Missing "url"' });
    }
    
    const urlValidation = validateUrl(url);
    
    if (!urlValidation.valid) {
        return res.json({ submittedUrl: url, ...urlValidation, quoteVerified: null });
    }
    
    let quoteVerification = null;
    if (quote && quote.trim().length > 10) {
        quoteVerification = await doesQuoteExistOnPage(url, quote);
    }
    
    res.json({
        submittedUrl: url,
        valid: true,
        urlReason: urlValidation.reason,
        quoteVerified: quoteVerification
    });
});



// Start the server
app.listen(PORT, () => {
    console.log(`URL Validator API running at http://localhost:${PORT}`);
});