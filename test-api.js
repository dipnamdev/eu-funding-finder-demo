// Simple test script for the API
import axios from 'axios';

const API_URL = 'http://localhost:3000';

async function testAPI() {
    console.log('🧪 Testing EU Grant Finder API...\n');

    // Test 1: Health Check
    try {
        console.log('1️⃣ Testing health check endpoint...');
        const healthResponse = await axios.get(`${API_URL}/`);
        console.log('✅ Health check passed:', healthResponse.data);
    } catch (error) {
        console.error('❌ Health check failed:', error.message);
    }

    // Test 2: Search Endpoint
    try {
        console.log('\n2️⃣ Testing search endpoint...');
        const searchPayload = {
            keywords: 'renewable energy',
            status: 'OPEN',
            page: 1,
            pageSize: 5
        };

        const searchResponse = await axios.post(`${API_URL}/api/search`, searchPayload);
        console.log('✅ Search successful!');
        console.log(`   Total results: ${searchResponse.data.total}`);
        console.log(`   Results returned: ${searchResponse.data.results.length}`);

        if (searchResponse.data.results.length > 0) {
            console.log('\n   First result:');
            const first = searchResponse.data.results[0];
            console.log(`   - Title: ${first.title}`);
            console.log(`   - Status: ${first.status}`);
            console.log(`   - Programme: ${first.programme}`);
        }
    } catch (error) {
        console.error('❌ Search failed:', error.message);
        if (error.response) {
            console.error('   Response:', error.response.data);
        }
    }

    console.log('\n✨ API tests complete!');
}

testAPI();
