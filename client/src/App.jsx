import React, { useState } from 'react';
import axios from 'axios';
import OrganisationForm from './components/OrganisationForm';
import ResultsPage from './components/ResultsPage';
import GrantDetails from './components/GrantDetails';
import './index.css';

// Use relative path for production, localhost for development
const API_URL = import.meta.env.PROD ? '/api' : 'http://localhost:3000/api';

function App() {
  const [view, setView] = useState('form'); // 'form' | 'results' | 'details'
  const [results, setResults] = useState([]);
  const [selectedGrant, setSelectedGrant] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [page, setPage] = useState(1);
  const [currentQuery, setCurrentQuery] = useState(null); // Store query for pagination

  const performSearch = async (payload, pageNum, append = false) => {
    setIsLoading(true);
    setError(null);
    try {
      // Add pagination params
      const finalPayload = { ...payload, page: pageNum, pageSize: 12 };

      const response = await axios.post(`${API_URL}/search`, finalPayload);

      if (response.data && response.data.results) {
        setResults(prev => append ? [...prev, ...response.data.results] : response.data.results);
        setView('results');
      } else {
        if (!append) setResults([]);
      }
    } catch (err) {
      console.error("Search failed", err);
      setError("Something went wrong while searching. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (formData) => {
    // Convert form data to API payload
    const payload = {
      organisation: formData.organisation,
      country: formData.country,
      type: formData.type,
      status: formData.status,
      keywords: formData.keywords,
      description: formData.description,
    };

    setCurrentQuery(payload);
    setPage(1);
    await performSearch(payload, 1, false);
  };

  const handleLoadMore = async () => {
    if (!currentQuery) return;
    const nextPage = page + 1;
    setPage(nextPage);
    await performSearch(currentQuery, nextPage, true);
  };

  const handleGrantClick = (grant) => {
    setSelectedGrant(grant);
    setView('details');
  };

  const handleBackToResults = () => {
    setSelectedGrant(null);
    setView('results');
  };

  const handleBackToForm = () => {
    setResults([]);
    setView('form');
  };

  return (
    <div className="App">
      <header style={{ marginBottom: '3rem', paddingTop: '1rem' }}>
        <h1 style={{ fontSize: '3rem', cursor: 'pointer' }} onClick={handleBackToForm}>
          EU Grant Finder
        </h1>
        <p style={{ color: '#94a3b8' }}>AI-Powered Opportunity Matching</p>
      </header>

      {error && (
        <div style={{ color: '#f87171', background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' }}>
          {error}
        </div>
      )}

      <main>
        {view === 'form' && (
          <OrganisationForm onSubmit={handleSearch} isLoading={isLoading} />
        )}

        {view === 'results' && (
          <ResultsPage
            results={results}
            onGrantClick={handleGrantClick}
            onBack={handleBackToForm}
            onLoadMore={handleLoadMore}
            isLoading={isLoading}
          />
        )}

        {view === 'details' && (
          <GrantDetails
            grant={selectedGrant}
            onBack={handleBackToResults}
          />
        )}
      </main>
    </div>
  );
}

export default App;
