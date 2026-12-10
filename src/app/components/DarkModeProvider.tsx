'use client';

import {createContext, type ReactNode, useCallback, useContext, useMemo, useSyncExternalStore} from 'react';

type Theme = 'light' | 'dark';

interface DarkModeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined);
const THEME_CHANGE_EVENT = 'theme-change';

function isTheme(value: string | null | undefined): value is Theme {
    return value === 'light' || value === 'dark';
}

function getStoredTheme(): Theme | null {
    try {
        const savedTheme = localStorage.getItem('theme');
        return isTheme(savedTheme) ? savedTheme : null;
    } catch {
        return 'light';
    }
}

function getClientTheme(): Theme {
    const storedTheme = getStoredTheme();
    if (storedTheme !== null) {
        return storedTheme;
    }

    const rootTheme = document.documentElement.dataset.theme;
    return isTheme(rootTheme) ? rootTheme : 'light';
}

function getServerTheme(): Theme {
    return 'light';
}

function subscribeToTheme(onChange: () => void) {
    window.addEventListener(THEME_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, onChange);
}

function applyTheme(theme: Theme) {
    document.documentElement.dataset.theme = theme;
    try {
        localStorage.setItem('theme', theme);
    } catch {
        // The current page can still use the selected theme without persistence.
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

export function DarkModeProvider({children}: { readonly children: ReactNode }) {
    const theme = useSyncExternalStore(subscribeToTheme, getClientTheme, getServerTheme);
    const toggleTheme = useCallback(() => {
        applyTheme(theme === 'light' ? 'dark' : 'light');
    }, [theme]);

    const value = useMemo(() => ({theme, toggleTheme}), [theme, toggleTheme]);

    return (
        <DarkModeContext.Provider value={value}>
            {children}
        </DarkModeContext.Provider>
    );
}

export function useDarkMode() {
    const context = useContext(DarkModeContext);
    if (context === undefined) {
        throw new Error('useDarkMode must be used within a DarkModeProvider');
    }
    return context;
}
