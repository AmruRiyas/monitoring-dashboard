import React from 'react';

function DashboardControl({ activeType, onTypeChange }) {
    const types = ['All', 'Service', 'Node'];

    return (
        <div style={{
            display: 'flex',
            gap: '0.25rem',
            background: 'hsl(210, 40%, 94%)',
            padding: '4px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--glass-stroke)',
            height: '42px', // Match SearchBar and Dropdown height
            boxSizing: 'border-box',
            alignItems: 'center'
        }}>
            {types.map(type => (
                <button
                    key={type}
                    onClick={() => onTypeChange(type)}
                    style={{
                        background: activeType === type ? 'white' : 'transparent',
                        color: activeType === type ? 'var(--primary)' : 'var(--text-muted)',
                        border: 'none',
                        padding: '0 1.25rem',
                        height: '32px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.815rem',
                        fontWeight: activeType === type ? 800 : 600,
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        boxShadow: activeType === type ? '0 2px 4px rgba(0,0,0,0.05)' : 'none',
                        whiteSpace: 'nowrap'
                    }}
                >
                    {type === 'All' ? 'All Resources' : `${type}s`}
                </button>
            ))}
        </div>
    );
}

export default DashboardControl;
