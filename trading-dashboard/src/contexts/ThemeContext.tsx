import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { type Theme, THEMES, applyTheme } from '../lib/themes'

interface ThemeContextType {
    currentTheme: Theme
    setTheme: (theme: Theme | string) => void
    availableThemes: Theme[]
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)


export function ThemeProvider({ children }: { children: ReactNode }) {
    const [currentTheme, setCurrentTheme] = useState<Theme>(() => {
        try {
            const savedThemeId = localStorage.getItem('app-theme')
            return THEMES.find(t => t.id === savedThemeId) || THEMES[0]
        } catch (e) {
            console.error('Failed to access localStorage in ThemeProvider', e)
            return THEMES[0]
        }
    })

    useEffect(() => {
        try {
            applyTheme(currentTheme)
            localStorage.setItem('app-theme', currentTheme.id)
        } catch (e) {
            console.error('Failed to update localStorage in ThemeProvider', e)
        }
    }, [currentTheme])

    const setTheme = (theme: Theme | string) => {
        const themeToSet = typeof theme === 'string'
            ? THEMES.find(t => t.id === theme)
            : theme

        if (themeToSet) {
            setCurrentTheme(themeToSet)
        }
    }

    return (
        <ThemeContext.Provider value={{ currentTheme, setTheme, availableThemes: THEMES }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext)
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider')
    }
    return context
}
