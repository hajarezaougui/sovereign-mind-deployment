import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { AppProviders } from './providers/AppProviders';
import { AuthProvider, useAuth } from './providers/AuthProvider';
import { Cockpit } from './layout/Cockpit';
import { AuthScreen } from '../features/auth/AuthScreen';
function AppContent() {
    const { user, loading, signOut } = useAuth();
    if (loading) {
        return (_jsx("div", { style: {
                minHeight: '100vh',
                display: 'grid',
                placeItems: 'center',
                background: '#080d16',
                color: '#cbd5e1',
            }, children: "Chargement..." }));
    }
    if (!user)
        return _jsx(AuthScreen, {});
    return (_jsxs(AppProviders, { children: [_jsx(Cockpit, {}), _jsx("button", { type: "button", onClick: () => signOut().catch((error) => {
                    console.error('Sign out failed:', error);
                }), style: {
                    position: 'fixed',
                    right: 16,
                    bottom: 16,
                    zIndex: 9999,
                    padding: '9px 13px',
                    border: '1px solid #52647d',
                    borderRadius: 8,
                    background: '#172235',
                    color: '#e2e8f0',
                    cursor: 'pointer',
                    fontSize: 12,
                }, children: "D\u00E9connexion" })] }));
}
export function App() {
    return (_jsx(AuthProvider, { children: _jsx(AppContent, {}) }));
}
