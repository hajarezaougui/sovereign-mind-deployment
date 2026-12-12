import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useAuth } from '@/app/providers/AuthProvider';
export function AuthScreen() {
    const { signIn, signUp } = useAuth();
    const [mode, setMode] = useState('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setNotice('');
        setBusy(true);
        try {
            if (mode === 'login') {
                await signIn(email.trim(), password);
            }
            else {
                const hasSession = await signUp(email.trim(), password);
                if (!hasSession) {
                    setNotice('Inscription reçue. Vérifiez votre boîte mail pour confirmer votre adresse avant de vous connecter.');
                }
                else {
                    setNotice('Votre compte a été créé.');
                }
            }
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue.');
        }
        finally {
            setBusy(false);
        }
    }
    const inputStyle = {
        width: '100%',
        boxSizing: 'border-box',
        padding: '13px 14px',
        borderRadius: 8,
        border: '1px solid #303746',
        background: '#111722',
        color: '#f1f5f9',
        fontSize: 14,
        outline: 'none',
    };
    return (_jsx("main", { style: {
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            background: '#080d16',
            color: '#f1f5f9',
            fontFamily: 'Inter, system-ui, sans-serif',
        }, children: _jsxs("section", { style: {
                width: '100%',
                maxWidth: 420,
                padding: 32,
                border: '1px solid #263142',
                borderRadius: 16,
                background: '#101722',
                boxShadow: '0 20px 70px rgba(0,0,0,.35)',
            }, children: [_jsxs("div", { style: { textAlign: 'center', marginBottom: 30 }, children: [_jsx("div", { style: {
                                fontSize: 12,
                                letterSpacing: 4,
                                color: '#8da9d8',
                                marginBottom: 14,
                            }, children: "SOVEREIGN MIND" }), _jsx("h1", { style: { fontSize: 25, margin: 0, fontWeight: 600 }, children: mode === 'login' ? 'Bienvenue' : 'Créer un compte' }), _jsx("p", { style: { color: '#98a5b8', fontSize: 14, marginTop: 10 }, children: mode === 'login'
                                ? 'Connectez-vous pour accéder à votre espace.'
                                : 'Créez votre compte pour commencer.' })] }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsx("label", { style: { display: 'block', fontSize: 13, marginBottom: 8 }, children: "Adresse e-mail" }), _jsx("input", { type: "email", required: true, autoComplete: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "nom@exemple.com", style: { ...inputStyle, marginBottom: 20 } }), _jsx("label", { style: { display: 'block', fontSize: 13, marginBottom: 8 }, children: "Mot de passe" }), _jsx("input", { type: "password", required: true, minLength: 6, autoComplete: mode === 'login' ? 'current-password' : 'new-password', value: password, onChange: (e) => setPassword(e.target.value), placeholder: "6 caract\u00E8res minimum", style: { ...inputStyle, marginBottom: 20 } }), error && (_jsx("p", { role: "alert", style: {
                                color: '#ff9292',
                                fontSize: 13,
                                lineHeight: 1.5,
                                margin: '0 0 16px',
                            }, children: error })), notice && (_jsx("p", { role: "status", style: {
                                color: '#9bc9ad',
                                fontSize: 13,
                                lineHeight: 1.5,
                                margin: '0 0 16px',
                            }, children: notice })), _jsx("button", { type: "submit", disabled: busy, style: {
                                width: '100%',
                                padding: 14,
                                border: 0,
                                borderRadius: 8,
                                background: busy ? '#52647d' : '#7898c7',
                                color: '#08111e',
                                fontWeight: 700,
                                cursor: busy ? 'wait' : 'pointer',
                                fontSize: 14,
                            }, children: busy
                                ? 'Veuillez patienter...'
                                : mode === 'login' ? 'Se connecter' : 'Créer mon compte' })] }), _jsxs("div", { style: {
                        textAlign: 'center',
                        marginTop: 24,
                        color: '#a4afbf',
                        fontSize: 13,
                    }, children: [mode === 'login' ? 'Pas encore de compte ? ' : 'Déjà inscrit ? ', _jsx("button", { type: "button", onClick: () => {
                                setMode(mode === 'login' ? 'signup' : 'login');
                                setError('');
                                setNotice('');
                            }, style: {
                                border: 0,
                                background: 'transparent',
                                color: '#9dbce8',
                                cursor: 'pointer',
                                fontWeight: 600,
                            }, children: mode === 'login' ? 'Créer un compte' : 'Se connecter' })] })] }) }));
}
