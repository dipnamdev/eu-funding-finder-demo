import OpenAI from 'openai';

// ==============================
// CONSTANTS
// ==============================

const EU_OPEN_STATUS = ['31094501', '31094502', '31094503'];
const EU_FORTHCOMING_STATUS = ['31094502'];
const EU_CLOSED_STATUS = ['31094503', '31094504'];

const FALLBACK_QUERY = {
    bool: {
        must: [
            { terms: { type: ['1'] } }  // Grants only
        ]
    },
    pageNumber: 1,
    pageSize: 20,
    languages: ['en']
};

const SYSTEM_PROMPT = `
You generate EU Grants & Tenders Search API queries.

Rules:
- Output ONLY valid JSON
- No text, no markdown
- Root fields required: bool, pageNumber, pageSize, languages
- Always include grants only: terms.type = ["1"]
- Do NOT use these fields:
  applicant, SME, funding, budget, title, status, content
- Programme mapping:
  HORIZON → frameworkProgramme ["43108390"]
`;

// ==============================
// SANITIZER (CRITICAL)
// ==============================

/**
 * Ensures LLM output is EU-API-safe.
 * Removes unsupported fields and fixes pagination keys.
 * Also enforces the status filter.
 */
function sanitizeLlmQuery(llmQuery, statusFilter = 'OPEN', typeFilter = null) {
    const mustClauses = llmQuery?.bool?.must || [];
    const cleanedMust = [];

    // Filter out any existing status or type terms to avoid duplication
    for (const clause of mustClauses) {
        if (clause.terms) {
            if (clause.terms.status) continue;
            if (clause.terms.type) continue;
            cleanedMust.push(clause);
        }
    }

    // Re-inject Type based on filter or default to Grants (1)
    if (typeFilter) {
        cleanedMust.push({ terms: { type: [typeFilter] } });
    } else {
        // Default to Grants if not specified
        cleanedMust.push({ terms: { type: ['1'] } });
    }

    // Inject Status based on user choice
    if (statusFilter === 'OPEN') {
        cleanedMust.push({ terms: { status: EU_OPEN_STATUS } });
    } else if (statusFilter === 'FORTHCOMING') {
        cleanedMust.push({ terms: { status: EU_FORTHCOMING_STATUS } });
    } else if (statusFilter === 'CLOSED') {
        cleanedMust.push({ terms: { status: EU_CLOSED_STATUS } });
    }
    // If "ALL", we just don't add a status clause

    llmQuery.bool = llmQuery.bool || {};
    llmQuery.bool.must = cleanedMust;

    // Enforce correct pagination keys
    llmQuery.pageNumber = llmQuery.pageNumber || 1;
    llmQuery.pageSize = llmQuery.pageSize || 20;
    llmQuery.languages = ['en'];

    return llmQuery;
}

// ==============================
// MAIN QUERY BUILDER
// ==============================

/**
 * Generates an EU search query JSON using an LLM.
 * Falls back safely if LLM is unavailable or fails.
 */
export async function buildEuQuery(userData) {
    const apiKey = process.env.DEEPSEEK_API_KEY;

    // Construct search text from applicable fields
    const textFields = [];
    if (userData.keywords) textFields.push(userData.keywords);
    if (userData.description) textFields.push(userData.description);
    if (userData.organisation) textFields.push(userData.organisation);

    const combinedText = textFields.join(' ');
    const statusPref = userData.status || 'OPEN';
    const typePref = userData.type; // e.g. "1" for Grants, "0" for Tenders

    // --------------------------
    // Fallback (NO LLM)
    // --------------------------
    if (!apiKey) {
        console.warn('No DEEPSEEK_API_KEY found. Using fallback query.');
        const query = JSON.parse(JSON.stringify(FALLBACK_QUERY)); // Deep copy

        // Text search is passed via side-channel _text_param, NOT in JSON
        if (combinedText) {
            query._text_param = combinedText;
        }

        // Add status manually for fallback
        if (statusPref === 'OPEN') {
            query.bool.must.push({ terms: { status: EU_OPEN_STATUS } });
        } else if (statusPref === 'FORTHCOMING') {
            query.bool.must.push({ terms: { status: EU_FORTHCOMING_STATUS } });
        } else if (statusPref === 'CLOSED') {
            query.bool.must.push({ terms: { status: EU_CLOSED_STATUS } });
        }

        // Add Type if specified
        if (typePref) {
            // Remove default type=1 grant if it exists in fallback
            query.bool.must = query.bool.must.filter(
                c => !(c.terms && c.terms.type)
            );
            query.bool.must.push({ terms: { type: [typePref] } });
        }

        return query;
    }

    try {
        console.log('LLM API key found. Generating query...');
        const client = new OpenAI({
            apiKey,
            baseURL: 'https://api.deepseek.com'
        });

        // We pass the combined text to the prompt as "keywords" effectively
        const promptData = {
            programme: userData.programme
        };

        const userPrompt = `
Build EU search query JSON from this input:

${JSON.stringify(promptData, null, 2)}
`;

        const response = await client.chat.completions.create({
            model: 'deepseek-chat',
            messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                { role: 'user', content: userPrompt }
            ],
            response_format: { type: 'json_object' }
        });

        const llmQuery = JSON.parse(response.choices[0].message.content);
        const sanitizedQuery = sanitizeLlmQuery(llmQuery, statusPref, typePref);

        // Inject text param if it exists
        if (combinedText) {
            sanitizedQuery._text_param = combinedText;
        }

        console.log('Generated EU query:', sanitizedQuery);
        return sanitizedQuery;

    } catch (error) {
        console.error('LLM generation failed:', error.message);
        const fallback = JSON.parse(JSON.stringify(FALLBACK_QUERY));
        if (combinedText) {
            fallback._text_param = combinedText;
        }
        return fallback;
    }
}
