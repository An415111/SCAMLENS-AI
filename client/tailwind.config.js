/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        canvas: '#F7F8FA',
        surface: '#FFFFFF',
        secondary: '#F0F2F5',
        ink: '#20242C',
        muted: '#737B89',
        brand: {
          DEFAULT: '#4778E8',
          hover: '#3A68D4',
          light: '#EAF1FF',
        },
        mint: {
          DEFAULT: '#DDF6EB',
          dark: '#239B68',
        },
        success: '#239B68',
        warning: '#E89A39',
        danger: '#E05252',
        line: '#E8EBF0',
      },
      borderRadius: {
        card: '16px',
        input: '12px',
      },
      boxShadow: {
        soft: '0 2px 12px rgba(32, 36, 44, 0.04), 0 1px 2px rgba(32, 36, 44, 0.03)',
        card: '0 6px 24px rgba(32, 36, 44, 0.05), 0 1px 3px rgba(32, 36, 44, 0.04)',
        elevated: '0 14px 40px rgba(32, 36, 44, 0.08), 0 2px 8px rgba(32, 36, 44, 0.04)',
      },
    },
  },
  plugins: [],
};
