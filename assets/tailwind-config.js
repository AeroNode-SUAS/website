// Shared Tailwind (Play CDN) config for every AeroNode page.
// Load this right after https://cdn.tailwindcss.com.
//
// The palette is remapped site-wide so existing utility classes pick up the new look:
//  - `indigo` / `purple` now resolve to the AeroNode blue scale
//  - `gray` is a navy-tinted neutral that matches the logo background
//  - radii are tighter and shadows are hairline outlines rather than soft glows
(function () {
    const blue = {
        50: '#eff5ff', 100: '#dce8fe', 200: '#c0d5fd', 300: '#94b7fb', 400: '#6192f6',
        500: '#3c70ef', 600: '#2457d6', 700: '#1d45b2', 800: '#1d3a8c', 900: '#1c326e', 950: '#13204a'
    };
    const gray = {
        50: '#f5f7fa', 100: '#eceff4', 200: '#dce1e9', 300: '#c2c9d5', 400: '#8d97a8',
        500: '#636e82', 600: '#4a5466', 700: '#333c4d', 800: '#1d2738', 900: '#131c2c', 950: '#0c1321'
    };
    const hairline = '0 0 0 1px var(--hairline)';

    tailwind.config = {
        darkMode: 'class',
        theme: {
            extend: {
                fontFamily: {
                    sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
                    mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
                    brand: ['Montserrat', '"IBM Plex Sans"', 'sans-serif'],
                },
                colors: {
                    primary: blue[600],
                    'primary-dark': '#7cc0ea',
                    sky: { ...blue, 300: '#9fd2f0', 400: '#7cc0ea' },
                    indigo: blue,
                    purple: blue,
                    blue: blue,
                    gray: gray,
                    navy: '#0f1b30',
                },
                borderRadius: {
                    lg: '6px', xl: '8px', '2xl': '10px', '3xl': '12px', '1xl': '8px',
                },
                boxShadow: {
                    sm: hairline,
                    md: hairline,
                    lg: hairline,
                    xl: hairline,
                    '2xl': '0 0 0 1px var(--hairline), 0 24px 48px -24px rgba(8, 15, 30, 0.35)',
                },
            },
        },
    };
})();
