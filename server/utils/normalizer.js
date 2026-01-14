/**
 * Normalizes grant data from EU API response
 */

export function normalizeGrant(item) {
    const meta = item.metadata || {};

    // Helper to pick first value from array or return single value
    const pick = (key) => {
        const v = meta[key];
        return Array.isArray(v) && v.length > 0 ? v[0] : null;
    };

    // Status Mapping
    const statusCode = pick('status');
    const statusMap = {
        '31094501': 'Open for submission',
        '31094502': 'Forthcoming',
        '31094503': 'Closed',
        '31094504': 'Closed'
    };
    const status = statusMap[statusCode] || 'Unknown';

    // Date formatting
    const formatDate = (dateStr) => {
        if (!dateStr) return null;
        try {
            // Handle formats like 2015-06-12T16:30:00.000+0000 or 2015-06-12T16:30:00Z
            return dateStr.split('T')[0];
        } catch {
            return dateStr;
        }
    };

    // Type Mapping (Contract Type)
    const ctypeCode = pick('contractType');
    const ctypeMap = {
        '31095498': 'Services',
        '31095499': 'Supplies',
        '31095500': 'Works'
    };
    const typeStr = ctypeMap[ctypeCode] || pick('type') || 'Grant';

    // URL Extraction
    let euUrl = item.url;
    if (!euUrl) {
        euUrl = pick('url');
    }

    if (Array.isArray(euUrl)) {
        euUrl = euUrl.length > 0 ? euUrl[0] : null;
    }

    // Fallback URL construction
    if (!euUrl) {
        const cftId = pick('cftId');
        const callId = pick('callIdentifier');

        if (cftId) {
            euUrl = `https://etendering.ted.europa.eu/cft/cft-display.html?cftId=${cftId}`;
        } else if (callId) {
            const cleanId = callId.toLowerCase().trim();
            euUrl = `https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/opportunities/topic-details/${cleanId}`;
        }
    }

    return {
        id: item.reference,
        title: pick('title') || item.title || 'Untitled Opportunity',
        summary: pick('description') || item.summary || 'No description available.',
        deadline: formatDate(pick('deadlineDate')),
        startDate: formatDate(pick('startDate')),
        programme: pick('programmePeriod') || 'EU Funding',
        callIdentifier: pick('callIdentifier'),
        status,
        country: pick('placesOfDeliveryOrPerformance') || 'EU Wide',
        type: typeStr,
        eu_url: euUrl
    };
}
