import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

interface BrandContextType {
    brandLogo: string | null
    setBrandLogo: (logo: string | null) => void
    uploadLogo: (file: File) => Promise<void>
    removeLogo: () => void
    primaryColor: string
    setPrimaryColor: (color: string) => void
    secondaryColor: string
    setSecondaryColor: (color: string) => void
}

const BrandContext = createContext<BrandContextType | undefined>(undefined)

export function BrandProvider({ children }: { children: ReactNode }) {
    const [brandLogo, setBrandLogoState] = useState<string | null>(() => {
        try {
            return localStorage.getItem('brand-logo')
        } catch (e) {
            console.error('Failed to access localStorage in BrandProvider', e)
            return null
        }
    })

    useEffect(() => {
        try {
            if (brandLogo) {
                localStorage.setItem('brand-logo', brandLogo)
            } else {
                localStorage.removeItem('brand-logo')
            }
        } catch (e) {
            console.error('Failed to update localStorage in BrandProvider', e)
        }
    }, [brandLogo])

    const setBrandLogo = (logo: string | null) => {
        setBrandLogoState(logo)
    }

    const uploadLogo = async (file: File): Promise<void> => {
        // Validate file
        const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml']
        if (!validTypes.includes(file.type)) {
            throw new Error('Invalid file type. Please upload PNG, JPG, or SVG.')
        }

        const maxSize = 2 * 1024 * 1024 // 2MB
        if (file.size > maxSize) {
            throw new Error('File size must be less than 2MB.')
        }

        // Convert to base64 for localStorage
        return new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = () => {
                const result = reader.result as string
                setBrandLogoState(result)
                resolve()
            }
            reader.onerror = () => reject(new Error('Failed to read file'))
            reader.readAsDataURL(file)
        })
    }

    const [primaryColor, setPrimaryColor] = useState('#3b82f6')
    const [secondaryColor, setSecondaryColor] = useState('#1e293b')

    const removeLogo = () => {
        setBrandLogoState(null)
    }

    return (
        <BrandContext.Provider value={{
            brandLogo,
            setBrandLogo,
            uploadLogo,
            removeLogo,
            primaryColor,
            setPrimaryColor,
            secondaryColor,
            setSecondaryColor
        }}>
            {children}
        </BrandContext.Provider>
    )
}

export function useBrand() {
    const context = useContext(BrandContext)
    if (!context) {
        throw new Error('useBrand must be used within BrandProvider')
    }
    return context
}
