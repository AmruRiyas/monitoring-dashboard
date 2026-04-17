import React, { useState, useRef, useEffect } from 'react';
import { ENV_NAMES } from '../config/infraConfig';

function FilterBar({ selected, onSelect, customOptions }) {
    const options = customOptions || ['All', 'PROD', 'UAT', ...ENV_NAMES];
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div ref={dropdownRef} style={{ position: 'relative', width: '220px' }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '100%',
                    padding: '0.625rem 1rem',
                    background: 'white',
                    border: '1px solid var(--glass-stroke)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    color: 'var(--text-main)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ opacity: 0.6 }}>🌍</span>
                    <span>{selected === 'All' ? 'All Environments' : selected}</span>
                </div>
                <span style={{
                    transition: 'transform 0.3s',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    fontSize: '0.75rem',
                    opacity: 0.5
                }}>▼</span>
            </button>

            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    left: 0,
                    right: 0,
                    background: 'white',
                    border: '1px solid var(--glass-stroke)',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                    padding: '0.5rem',
                    zIndex: 100,
                    maxHeight: '300px',
                    overflowY: 'auto',
                    animation: 'fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                }}>
                    {options.map(env => (
                        <div
                            key={env}
                            onClick={() => {
                                onSelect(env);
                                setIsOpen(false);
                            }}
                            style={{
                                padding: '0.625rem 0.875rem',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '0.875rem',
                                fontWeight: selected === env ? 800 : 500,
                                color: selected === env ? 'var(--primary)' : 'var(--text-muted)',
                                background: selected === env ? 'var(--primary-glow)' : 'transparent',
                                transition: 'all 0.2s',
                                marginBottom: '2px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between'
                            }}
                            onMouseEnter={(e) => {
                                if (selected !== env) {
                                    e.currentTarget.style.background = 'hsl(210, 40%, 98%)';
                                    e.currentTarget.style.color = 'var(--text-main)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (selected !== env) {
                                    e.currentTarget.style.background = 'transparent';
                                    e.currentTarget.style.color = 'var(--text-muted)';
                                }
                            }}
                        >
                            {env}
                            {selected === env && <span>✓</span>}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default FilterBar;
