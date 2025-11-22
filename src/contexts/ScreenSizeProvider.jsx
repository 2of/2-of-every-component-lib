// contexts/ScreenSizeContext.jsx
import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
} from 'react';

const ScreenSizeContext = createContext('lg');

// Default breakpoints
const defaultBreakpoints = {
    sm: 0,
    md: 768,
    lg: 1024,
};

export const ScreenSizeProvider = ({
                                       children,
                                       breakpoints = defaultBreakpoints,
                                   }) => {
    const computeSize = useCallback(() => {
        if (typeof window === 'undefined') return 'lg'; // SSR fallback

        const width = window.innerWidth;

        if (width < breakpoints.md) return 'sm';
        if (width >= breakpoints.md && width < breakpoints.lg) return 'md';
        return 'lg';
    }, [breakpoints]);

    const [screenSize, setScreenSize] = useState(computeSize());

    useEffect(() => {
        const handleResize = () => setScreenSize(computeSize());
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [computeSize]);

    return (
        <ScreenSizeContext.Provider value={screenSize}>
            {children}
        </ScreenSizeContext.Provider>
    );
};

export const useScreenSize = () => useContext(ScreenSizeContext);
