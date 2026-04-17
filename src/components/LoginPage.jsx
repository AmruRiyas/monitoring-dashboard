import React, { useState } from 'react';

function LoginPage({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username === 'ADMIN' && password === 'SRE@123') {
            onLogin(username);
        } else {
            setError('Incorrect username or password');
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'hsl(210, 40%, 98%)',
            backgroundImage: 'radial-gradient(circle at 50% 50%, hsla(221, 83%, 53%, 0.05) 0%, transparent 70%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div className="glass-panel animate-in" style={{
                width: '100%',
                maxWidth: '440px',
                padding: '3.5rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--glass-stroke)',
                background: 'white',
                boxShadow: '0 20px 40px rgba(0,0,0,0.08)'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '64px',
                        height: '64px',
                        background: 'var(--grad-primary)',
                        borderRadius: '16px',
                        marginBottom: '1.5rem',
                        boxShadow: '0 8px 24px var(--primary-glow)',
                        fontSize: '2rem',
                        color: 'white'
                    }}>🛰️</div>
                    <h1 style={{
                        fontSize: '2rem',
                        fontWeight: 900,
                        margin: 0,
                        letterSpacing: '-0.04em',
                        color: 'var(--text-main)'
                    }}>
                        InfraWatch
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem', marginTop: '0.5rem', fontWeight: 600 }}>
                        Internal Infrastructure Gateway
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{
                            display: 'block',
                            marginBottom: '0.625rem',
                            fontSize: '0.875rem',
                            fontWeight: 700,
                            color: 'var(--text-muted)'
                        }}>
                            Security Identifier
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter Username"
                            style={{
                                width: '100%',
                                padding: '1rem',
                                background: 'hsl(210, 40%, 98%)',
                                border: '1px solid var(--glass-stroke)',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--text-main)',
                                fontSize: '1rem',
                                outline: 'none',
                                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                                boxSizing: 'border-box',
                                fontWeight: 500
                            }}
                            onFocus={(e) => {
                                e.target.style.background = 'white';
                                e.target.style.borderColor = 'var(--primary)';
                                e.target.style.boxShadow = '0 0 0 4px var(--primary-glow)';
                            }}
                            onBlur={(e) => {
                                e.target.style.background = 'hsl(210, 40%, 98%)';
                                e.target.style.borderColor = 'var(--glass-stroke)';
                                e.target.style.boxShadow = 'none';
                            }}
                        />
                    </div>

                    <div>
                        <label style={{
                            display: 'block',
                            marginBottom: '0.625rem',
                            fontSize: '0.875rem',
                            fontWeight: 700,
                            color: 'var(--text-muted)'
                        }}>
                            Authorized Token
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter Password"
                            style={{
                                width: '100%',
                                padding: '1rem',
                                background: 'hsl(210, 40%, 98%)',
                                border: '1px solid var(--glass-stroke)',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--text-main)',
                                fontSize: '1rem',
                                outline: 'none',
                                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                                boxSizing: 'border-box',
                                fontWeight: 500
                            }}
                            onFocus={(e) => {
                                e.target.style.background = 'white';
                                e.target.style.borderColor = 'var(--primary)';
                                e.target.style.boxShadow = '0 0 0 4px var(--primary-glow)';
                            }}
                            onBlur={(e) => {
                                e.target.style.background = 'hsl(210, 40%, 98%)';
                                e.target.style.borderColor = 'var(--glass-stroke)';
                                e.target.style.boxShadow = 'none';
                            }}
                        />
                    </div>

                    {error && (
                        <div style={{
                            padding: '1rem',
                            background: 'var(--status-critical-bg)',
                            border: '1px solid hsla(0, 84%, 60%, 0.1)',
                            borderRadius: 'var(--radius-md)',
                            color: 'var(--status-critical)',
                            fontSize: '0.875rem',
                            fontWeight: 700,
                            textAlign: 'center'
                        }}>
                            ⚠️ {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            padding: '1rem',
                            background: 'var(--grad-primary)',
                            border: 'none',
                            borderRadius: 'var(--radius-md)',
                            color: 'white',
                            fontSize: '1.125rem',
                            fontWeight: 800,
                            cursor: 'pointer',
                            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                            marginTop: '0.5rem',
                            boxShadow: '0 8px 16px -4px var(--primary-glow)'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 12px 24px -6px var(--primary-glow)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 8px 16px -4px var(--primary-glow)';
                        }}
                    >
                        Access Dashboard
                    </button>
                </form>
            </div>

            {/* Ambient Lighting */}
            <div style={{
                position: 'absolute',
                top: '-5%',
                left: '-5%',
                width: '30%',
                height: '30%',
                background: 'var(--primary-glow)',
                filter: 'blur(80px)',
                opacity: 0.15,
                pointerEvents: 'none'
            }}></div>
        </div>
    );
}

export default LoginPage;
