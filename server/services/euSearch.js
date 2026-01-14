import axios from 'axios';
import { normalizeGrant } from '../utils/normalizer.js';

const EU_SEARCH_URL = 'https://api.tech.ec.europa.eu/search-api/prod/rest/search';

/**
 * Search EU grants using the official API
 */
export async function searchEuGrants(query) {
    try {
        // Extract special fields that shouldn't be in the body
        const page = query.page || 0;
        const size = query.size || 12;
        const languages = query.languages || ['en'];

        // Extract text param if provided by builder (it's not part of JSON body)
        const textParam = query._text_param || '*';  // Default to wildcard if missing

        // Clean up the query object - remove fields that go in URL params
        const cleanQuery = { ...query };
        delete cleanQuery.page;
        delete cleanQuery.size;
        delete cleanQuery.languages;
        delete cleanQuery._text_param;
        delete cleanQuery.pageNumber;
        delete cleanQuery.pageSize;

        const params = {
            apiKey: 'SEDIA',
            text: textParam,
            page,
            size
        };

        // The remaining cleanQuery is the boolean query structure
        const response = await axios.post(EU_SEARCH_URL, cleanQuery, {
            params,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        if (response.status !== 200) {
            console.error('EU API Error:', response.data);
            return { total: 0, results: [] };
        }

        const data = response.data;
        const results = data.results || [];
        const normalized = results.map(normalizeGrant);

        return {
            total: data.totalResults || 0,
            results: normalized
        };

    } catch (error) {
        console.error('EU Search Error:', error.message);
        return { total: 0, results: [] };
    }
}
