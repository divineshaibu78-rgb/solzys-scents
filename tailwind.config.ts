import type { Config } from 'tailwindcss';
const config: Config = { darkMode: ['class'], content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'], theme: { extend: { colors: { cream: 'var(--cream)', ink: 'var(--ink)', gold: 'var(--gold)', rose: 'var(--rose)', sand: 'var(--sand)', surface: 'var(--surface)' }, fontFamily: { display: ['var(--font-display)'], sans: ['var(--font-sans)'] }, letterSpacing: { editorial: '-0.045em' } } }, plugins: [] };
export default config;
