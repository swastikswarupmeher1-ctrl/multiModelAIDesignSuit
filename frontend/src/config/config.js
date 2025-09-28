// Configuration for the Multimodal AI Design Analysis Suite
export const config = {
  // Backend API URL - change this to your FastAPI backend URL
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  
  // Demo mode - set to true to use sample data when backend is unavailable
  DEMO_MODE: import.meta.env.MODE === 'demo' || import.meta.env.VITE_DEMO_MODE === 'true',
  
  // API endpoints
  ENDPOINTS: {
    ANALYZE_FULL: '/analyze/full',
    ANALYZE_URL: '/analyze/url',
    GENERATE_WIREFRAME: '/generate/wireframe'
  },
  
  // Persona options
  PERSONAS: [
    { value: 'designer', label: 'UI/UX Designer' },
    { value: 'developer', label: 'Frontend Developer' },
    { value: 'product_manager', label: 'Product Manager' },
    { value: 'marketing', label: 'Marketing Specialist' },
    { value: 'accessibility', label: 'Accessibility Expert' }
  ],
  
  // Theme colors
  THEME: {
    primary: '#002B5B',
    secondary: '#00509E',
    accent: '#00A6FB',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#1A202C'
  }
};
