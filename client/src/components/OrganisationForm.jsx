import React, { useState } from 'react';

const OrganisationForm = ({ onSubmit, isLoading }) => {
    const [formData, setFormData] = useState({
        organisation: '',
        country: '',
        type: 'SME',
        status: 'OPEN',
        keywords: '',
        description: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="glass-card fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2>Tell us about your organisation</h2>
            <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
                We'll use AI to match you with the best EU funding opportunities.
            </p>

            <form onSubmit={handleSubmit}>
                <div style={{ textAlign: 'left' }}>
                    <label htmlFor="organisation">Organisation Name</label>
                    <input
                        id="organisation"
                        name="organisation"
                        value={formData.organisation}
                        onChange={handleChange}
                        placeholder="e.g. Acme Innovations Ltd."
                        required
                    />
                </div>

                <div style={{ textAlign: 'left' }}>
                    <label htmlFor="country">Country</label>
                    <input
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        placeholder="e.g. Germany"
                        required
                    />
                </div>

                <div style={{ textAlign: 'left' }}>
                    <label htmlFor="type">Organisation Type</label>
                    <select
                        id="type"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                    >
                        <option value="SME">SME (Small/Medium Enterprise)</option>
                        <option value="Research">Research Institute</option>
                        <option value="NGO">NGO / Non-profit</option>
                        <option value="University">University</option>
                        <option value="Public">Public Body</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div style={{ textAlign: 'left' }}>
                    <label htmlFor="status">Submission Status</label>
                    <select
                        id="status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="OPEN">Open for Submission</option>
                        <option value="FORTHCOMING">Forthcoming</option>
                        <option value="CLOSED">Closed</option>
                        <option value="ALL">All Statuses</option>
                    </select>
                </div>

                <div style={{ textAlign: 'left' }}>
                    <label htmlFor="keywords">Keywords (comma separated)</label>
                    <input
                        id="keywords"
                        name="keywords"
                        value={formData.keywords}
                        onChange={handleChange}
                        placeholder="e.g. AI, Green Energy, Health, Robotics"
                        required
                    />
                </div>

                <div style={{ textAlign: 'left' }}>
                    <label htmlFor="description">Detailed Description</label>
                    <textarea
                        id="description"
                        name="description"
                        rows="5"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe your main activities, goals, and what kind of funding you are looking for..."
                        required
                    />
                </div>

                <div style={{ marginTop: '2rem' }}>
                    <button type="submit" disabled={isLoading} style={{ width: '100%' }}>
                        {isLoading ? 'Analyzing with AI...' : 'Find Grants 🚀'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default OrganisationForm;
