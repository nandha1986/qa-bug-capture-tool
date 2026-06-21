/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#0f1117',
        panel:   '#161b27',
        card:    '#1e2537',
        border:  '#2d3748',
        subtle:  '#4a5568',
        muted:   '#718096',
        dim:     '#a0aec0',
        body:    '#e2e8f0',
        accent:  '#6366f1',
        'accent-hover': '#4f46e5',
        danger:  '#f56565',
        success: '#48bb78',
        warning: '#ed8936',
        autofill: '#131926',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
