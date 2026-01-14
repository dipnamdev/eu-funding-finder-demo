import React, { useState, useMemo } from 'react';

const ResultsPage = ({ results = [], onGrantClick, onBack, onLoadMore, isLoading }) => {
    const [filters, setFilters] = useState({
        programme: '',
        country: '',
        status: ''
    });

    // Extract unique values for filters
    const uniqueProgrammes = useMemo(() =>
        [...new Set(results.map(r => r.programme).filter(Boolean))], [results]);

    const uniqueCountries = useMemo(() =>
        [...new Set(results.map(r => r.country).filter(Boolean))], [results]);

    const uniqueStatuses = useMemo(() =>
        [...new Set(results.map(r => r.status).filter(Boolean))], [results]);

    const uniqueTypes = useMemo(() =>
        [...new Set(results.map(r => r.type).filter(Boolean))], [results]);

    const filteredResults = results.filter(grant => {
        const matchesProgramme = !filters.programme || grant.programme === filters.programme;
        const matchesCountry = !filters.country || grant.country === filters.country;
        const matchesType = !filters.type || grant.type === filters.type;

        // Status filtering logic (matching normalized strings from backend)
        let matchesStatus = true;
        if (filters.status) {
            if (filters.status === 'Open') {
                matchesStatus = grant.status && grant.status.includes('Open');
            } else if (filters.status === 'Forthcoming') {
                matchesStatus = grant.status && grant.status.includes('Forthcoming');
            } else if (filters.status === 'Closed') {
                matchesStatus = grant.status && grant.status.includes('Closed');
            } else {
                // Fallback for exact match if something else
                matchesStatus = grant.status === filters.status;
            }
        }

        return matchesProgramme && matchesCountry && matchesType && matchesStatus;
    });

    return (
        <div className="fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <button onClick={onBack} style={{ background: 'transparent', border: '1px solid var(--primary-color)' }}>
                    ← Back to Search
                </button>
                <h2>Found {filteredResults.length} Opportunities</h2>
            </div>

            {/* Filters */}
            <div className="glass-card" style={{ marginBottom: '2rem', padding: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <select
                        value={filters.programme}
                        onChange={(e) => setFilters(p => ({ ...p, programme: e.target.value }))}
                        style={{ flex: 1, minWidth: '150px' }}
                    >
                        <option value="">All Programmes</option>
                        {uniqueProgrammes.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    {/* 
                    <select
                        value={filters.type}
                        onChange={(e) => setFilters(p => ({ ...p, type: e.target.value }))}
                        style={{ flex: 1, minWidth: '150px' }}
                    >
                        <option value="">All Types</option>
                        {uniqueTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>

                    <select
                        value={filters.country}
                        onChange={(e) => setFilters(p => ({ ...p, country: e.target.value }))}
                        style={{ flex: 1, minWidth: '150px' }}
                    >
                        <option value="">All Countries</option>
                        {uniqueCountries.map(c => <option key={c} value={c}>{c}</option>)}
                    </select> */}

                    <select
                        value={filters.status}
                        onChange={(e) => setFilters(p => ({ ...p, status: e.target.value }))}
                        style={{ flex: 1, minWidth: '150px' }}
                    >
                        <option value="">All Statuses</option>
                        <option value="Open">Open</option>
                        <option value="Forthcoming">Forthcoming</option>
                    </select>
                </div>
            </div>

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '6rem 2rem' }}>
                {filteredResults.map(grant => (
                    <div
                        key={grant.id}
                        className="glass-card"
                        style={{
                            textAlign: 'left',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'all 0.3s ease',
                            height: '100%',
                            position: 'relative',
                            padding: '2rem',
                            background: 'rgba(30, 41, 59, 0.6)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            overflow: 'hidden'
                        }}
                        onClick={() => onGrantClick(grant)}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-6px)';
                            e.currentTarget.style.borderColor = 'var(--primary-color)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        {/* Card Header: Badges & Deadline */}
                        <div style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                                <span className={`badge ${grant.status?.toLowerCase().includes('open') ? 'badge-open' : 'badge-closed'}`} style={{ fontSize: '0.75rem', padding: '0.3em 0.8em', borderRadius: '20px' }}>
                                    {grant.status || 'Unknown'}
                                </span>
                                <span className="badge" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: '0.75rem', padding: '0.3em 0.8em', borderRadius: '20px' }}>
                                    {grant.type || 'Grant'}
                                </span>
                            </div>
                            {grant.deadline && (
                                <div style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.4rem', whiteSpace: 'nowrap' }}>
                                    <span role="img" aria-label="deadline">⏳</span> {grant.deadline}
                                </div>
                            )}
                        </div>

                        {/* Title */}
                        <h3 style={{
                            fontSize: '1.4rem',
                            marginBottom: '1rem',
                            color: '#f8fafc',
                            lineHeight: '1.4',
                            fontWeight: '700',
                            letterSpacing: '-0.02em',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical'
                        }}>
                            {grant.title}
                        </h3>

                        {/* Details Footer */}
                        <div style={{
                            marginTop: 'auto',
                            paddingTop: '1.25rem',
                            borderTop: '1px solid rgba(255,255,255,0.08)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontSize: '0.85rem',
                            color: '#64748b'
                        }}>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                {grant.callIdentifier && <span>🆔 {grant.callIdentifier}</span>}
                                {grant.country && <span>📍 {grant.country}</span>}
                            </div>
                            <div style={{ color: 'var(--accent-color)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                View Details <span>→</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredResults.length === 0 && (
                <p style={{ marginTop: '3rem', color: '#94a3b8' }}>No grants found matching your filters.</p>
            )}

            {filteredResults.length > 0 && (
                <div style={{ marginTop: '4rem', textAlign: 'center' }}>
                    <button
                        onClick={onLoadMore}
                        disabled={isLoading}
                        style={{
                            background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
                            border: 'none',
                            padding: '1rem 3rem',
                            fontSize: '1.1rem',
                            color: 'white',
                            cursor: isLoading ? 'not-allowed' : 'pointer',
                            borderRadius: '50px',
                            fontWeight: '600',
                            letterSpacing: '0.02em',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 4px 20px rgba(99, 102, 241, 0.4)'
                        }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        {isLoading ? 'Loading...' : 'Load More Results'}
                    </button>
                    <p style={{ marginTop: '1.5rem', color: '#64748b', fontSize: '0.9rem' }}>
                        Showing {filteredResults.length} items
                    </p>
                </div>
            )}
        </div>
    )
};

export default ResultsPage;
