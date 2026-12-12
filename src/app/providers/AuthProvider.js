import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useState, } from 'react';
import { supabase } from '@/lib/supabase';
import { setTokenProvider } from '@/services/aiClient';
const AuthContext = createContext(undefined);
export function AuthProvider({ children }) {
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        setTokenProvider(async () => {
            const { data, error } = await supabase.auth.getSession();
            if (error)
                return null;
            return data.session?.access_token ?? null;
        });
        let active = true;
        const { data: { subscription }, } = supabase.auth.onAuthStateChange((_event, nextSession) => {
            if (active)
                setSession(nextSession);
        });
        supabase.auth.getSession().then(({ data, error }) => {
            if (!active)
                return;
            setSession(error ? null : data.session);
            setLoading(false);
        }).catch(() => {
            if (!active)
                return;
            setSession(null);
            setLoading(false);
        });
        return () => {
            active = false;
            subscription.unsubscribe();
            setTokenProvider(null);
        };
    }, []);
    async function signIn(email, password) {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if (error)
            throw error;
    }
    async function signUp(email, password) {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
        });
        if (error)
            throw error;
        return Boolean(data.session);
    }
    async function signOut() {
        const { error } = await supabase.auth.signOut();
        if (error)
            throw error;
    }
    return (_jsx(AuthContext.Provider, { value: {
            session,
            user: session?.user ?? null,
            loading,
            signIn,
            signUp,
            signOut,
        }, children: children }));
}
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth doit être utilisé dans AuthProvider.');
    }
    return context;
}
