/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core Blue & Purple Brand System
        brand: {
          blue: '#2563eb',    // Vibrant Royal Blue
          indigo: '#4f46e5',  // Tech Indigo
          purple: '#7c3aed',  // Royal Purple
          violet: '#8b5cf6',  // Vivid Violet
          cyan: '#06b6d4',    // Orbital Cyan accent
          sky: '#38bdf8',     // Sky Blue highlight
        },
        primary: {
          DEFAULT: '#3b82f6',
          hover: '#2563eb',
          light: '#eff6ff',
          dark: '#1d4ed8',
          purple: '#8b5cf6',
        },
        // Dark Mode Deep Cosmic Surfaces (Blue & Purple tinted, NO brown)
        navy: {
          950: '#070b14', // Ultra deep cosmic canvas
          900: '#0d1322', // Primary card background
          850: '#131c31', // Elevated card / active hover
          800: '#1c2846', // Card border / divider
          750: '#243459', // Interactive hover border
          700: '#2e416f', // Focus ring / highlight edge
        },
        // Light Mode Surfaces (Clean Soft Blue-Lavender tinted)
        surface: {
          light: '#f6f8fd',
          card: '#ffffff',
          subtle: '#eef2fb',
          border: '#e2e8f4',
          borderHover: '#c7d5f0',
        },
        signal: {
          warning: '#f59e0b',     // Amber for oversaturation
          opportunity: '#10b981', // Emerald for high-growth
          purple: '#8b5cf6',      // Purple for skill clusters
          blue: '#3b82f6',        // Blue for core metrics
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -5px rgba(59, 130, 246, 0.35)',
        'glow-purple': '0 0 25px -5px rgba(139, 92, 246, 0.35)',
      }
    },
  },
  plugins: [],
}
