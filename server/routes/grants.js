import express from 'express';
import { buildEuQuery } from '../services/llmQueryBuilder.js';
import { searchEuGrants } from '../services/euSearch.js';

const router = express.Router();

/**
 * POST /api/search
 * Search for EU grants based on organization profile and description
 */
router.post('/search', async (req, res) => {
    try {
        const {
            organisation,
            country,
            type,
            status = 'OPEN',
            keywords,
            description,
            filters,
            page = 1,
            pageSize = 12
        } = req.body;

        // Build user data object
        const userData = {
            organisation,
            country,
            type,
            status,
            keywords,
            description,
            filters
        };

        // Generate EU query using LLM
        const euQuery = await buildEuQuery(userData);

        // Override/Set pagination from request
        euQuery.page = page;
        euQuery.size = pageSize;
        euQuery.pageNumber = page;
        euQuery.pageSize = pageSize;

        // Search EU grants
        const results = await searchEuGrants(euQuery);

        res.json(results);

    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({
            error: 'Search failed',
            message: error.message
        });
    }
});

/**
 * GET /api/:grant_id
 * Get single grant details (optional endpoint)
 */
router.get('/:grant_id', (req, res) => {
    res.json({
        message: 'Fetch single grant details (optional)'
    });
});

export default router;
