import React from 'react';

const GrantDetails = ({ grant, onBack }) => {
    if (!grant) return null;

    return (
        <div className="fade-in">
            <div style={{ marginBottom: '2rem', textAlign: 'left' }}>
                <button onClick={onBack} style={{ background: 'transparent', border: '1px solid var(--primary-color)' }}>
                    ← Back to Results
                </button>
            </div>

            <div className="glass-card" style={{ textAlign: 'left', padding: '3rem' }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                    <span className={`badge ${grant.status?.toLowerCase().includes('open') ? 'badge-open' : 'badge-closed'}`}>
                        {grant.status}
                    </span>
                    <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#a5b4fc' }}>
                        {grant.programme}
                    </span>
                    {grant.country && (
                        <span className="badge" style={{ background: 'rgba(236, 72, 153, 0.2)', color: '#fbcfe8' }}>
                            📍 {grant.country}
                        </span>
                    )}
                </div>

                <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', background: 'white', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'white' }}>
                    {grant.title}
                </h1>

                <div style={{ color: '#cbd5e1', lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '3rem' }}>
                    {grant.summary}
                </div>

                <div style={{ marginLeft: '-1rem', marginRight: '-1rem', padding: '1rem', display: 'flex', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)', justifyContent: 'space-around', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                    <div style={{ minWidth: '150px' }}>
                        <h4 style={{ color: '#94a3b8', margin: '0 0 0.5rem 0', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Reference ID</h4>
                        <p style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#f8fafc' }}>{grant.id}</p>
                    </div>
                    {grant.callIdentifier && (
                        <div style={{ minWidth: '150px' }}>
                            <h4 style={{ color: '#94a3b8', margin: '0 0 0.5rem 0', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Call ID</h4>
                            <p style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#f8fafc' }}>{grant.callIdentifier}</p>
                        </div>
                    )}
                    <div style={{ minWidth: '150px' }}>
                        <h4 style={{ color: '#94a3b8', margin: '0 0 0.5rem 0', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Action Type</h4>
                        <p style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#f8fafc' }}>{grant.type || 'Grant'}</p>
                    </div>
                    {grant.startDate && (
                        <div style={{ minWidth: '150px' }}>
                            <h4 style={{ color: '#94a3b8', margin: '0 0 0.5rem 0', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Opening Date</h4>
                            <p style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#f8fafc' }}>{grant.startDate}</p>
                        </div>
                    )}
                    <div style={{ minWidth: '150px' }}>
                        <h4 style={{ color: '#94a3b8', margin: '0 0 0.5rem 0', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Deadline</h4>
                        <p style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#f8fafc' }}>{grant.deadline || 'Open'}</p>
                    </div>
                    <div style={{ minWidth: '150px' }}>
                        <h4 style={{ color: '#94a3b8', margin: '0 0 0.5rem 0', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Location</h4>
                        <p style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#f8fafc' }}>{grant.country || 'EU Wide'}</p>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    {grant.eu_url ? (
                        <a href={grant.eu_url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', width: '100%', maxWidth: '400px' }}>
                            <button style={{
                                width: '100%',
                                fontSize: '1.2rem',
                                padding: '1rem',
                                background: 'linear-gradient(90deg, #ec4899, #8b5cf6)',
                                border: 'none',
                                borderRadius: '8px',
                                color: 'white',
                                cursor: 'pointer',
                                transition: 'transform 0.2s',
                                fontWeight: 'bold',
                                boxShadow: '0 4px 15px rgba(236, 72, 153, 0.4)'
                            }}
                                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                Apply on Official Portal ↗
                            </button>
                        </a>
                    ) : (
                        <button disabled style={{
                            width: '100%',
                            maxWidth: '400px',
                            fontSize: '1.2rem',
                            padding: '1rem',
                            background: '#475569',
                            border: 'none',
                            borderRadius: '8px',
                            color: '#94a3b8',
                            cursor: 'not-allowed',
                            fontWeight: 'bold'
                        }}>
                            Application Link Unavailable
                        </button>
                    )}
                </div>

            </div>
        </div>
    );
};

export default GrantDetails;
