import React from 'react';

function SearchBar({ value, onChange }) {
    return (
        <div style={{ position: 'relative', minWidth: '240px' }}>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search resources..."
                style={{
                    width: '100%',
                    height: '42px', // Standard SaaS header height
                    background: 'white',
                    border: '1px solid var(--glass-stroke)',
                    padding: '0.625rem 1rem 0.625rem 2.5rem',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text-main)',
                    fontSize: '0.925rem',
                    outline: 'none',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                    fontWeight: 500,
                    boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                    e.target.style.borderColor = 'var(--primary)';
                    e.target.style.boxShadow = '0 0 0 4px var(--primary-glow)';
                }}
                onBlur={(e) => {
                    e.target.style.borderColor = 'var(--glass-stroke)';
                    e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.02)';
                }}
            />
            <span style={{
                position: 'absolute',
                left: '0.875rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-dim)',
                fontSize: '0.9rem',
                opacity: 0.8
            }}>
                🔍
            </span>
        </div>
    );
}

export default SearchBar;
