import axios from 'axios';
import { config } from '../config/config';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: config.API_BASE_URL,
  timeout: 30000, // 30 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth tokens if needed
api.interceptors.request.use(
  (config) => {
    // Add any auth headers here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      throw new Error(`Server error: ${error.response.status} - ${error.response.data?.detail || error.response.statusText}`);
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('Network error: Unable to connect to the server. Please check if the backend is running.');
    } else {
      // Something else happened
      throw new Error(`Request error: ${error.message}`);
    }
  }
);

// Demo data for offline mode
const demoData = {
  analyze: {
    summary: {
      headline: "Design Analysis Complete",
      top_recommendations: [
        "Improve color contrast for better accessibility",
        "Add more whitespace between elements",
        "Consider mobile-first responsive design"
      ]
    },
    agent_outputs: {
      visual: {
        recommendations: [
          "Increase color contrast ratio to meet WCAG guidelines",
          "Use consistent spacing throughout the design",
          "Consider a more modern color palette"
        ],
        score: 7,
        details: "The design has good visual hierarchy but needs improvement in accessibility and consistency."
      },
      ux: {
        recommendations: [
          "Simplify the navigation structure",
          "Add clear call-to-action buttons",
          "Improve form usability"
        ],
        score: 6,
        details: "User experience could be enhanced with better information architecture and clearer user flows."
      },
      accessibility: {
        recommendations: [
          "Add alt text to all images",
          "Ensure keyboard navigation works properly",
          "Use semantic HTML elements"
        ],
        score: 5,
        details: "Accessibility needs significant improvement to meet modern standards."
      },
      market: {
        recommendations: [
          "Research competitor pricing strategies",
          "Identify unique value propositions",
          "Consider market positioning"
        ],
        score: 8,
        details: "Good market potential with room for differentiation."
      }
    },
    prioritization: {
      "Quick Wins": [
        { recommendation: "Add alt text to images", impact: 3, effort: 1 },
        { recommendation: "Increase button sizes", impact: 4, effort: 2 }
      ],
      "Major Projects": [
        { recommendation: "Redesign navigation", impact: 8, effort: 7 },
        { recommendation: "Implement responsive design", impact: 9, effort: 8 }
      ],
      "Fill-ins": [
        { recommendation: "Add micro-animations", impact: 3, effort: 4 },
        { recommendation: "Improve typography", impact: 4, effort: 3 }
      ],
      "Thankless Tasks": [
        { recommendation: "Update documentation", impact: 2, effort: 3 },
        { recommendation: "Code refactoring", impact: 3, effort: 5 }
      ]
    }
  },
  regenerate: {
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Generated Wireframe</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .container { max-width: 1200px; margin: 0 auto; }
          .header { background: #002B5B; color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
          .content { display: grid; grid-template-columns: 1fr 2fr; gap: 20px; }
          .sidebar { background: #f5f5f5; padding: 20px; border-radius: 8px; }
          .main { background: white; padding: 20px; border: 1px solid #ddd; border-radius: 8px; }
          .button { background: #00A6FB; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Improved Wireframe</h1>
            <p>Generated based on AI recommendations</p>
          </div>
          <div class="content">
            <div class="sidebar">
              <h3>Navigation</h3>
              <ul>
                <li>Home</li>
                <li>About</li>
                <li>Services</li>
                <li>Contact</li>
              </ul>
            </div>
            <div class="main">
              <h2>Main Content Area</h2>
              <p>This is the improved wireframe with better accessibility and user experience.</p>
              <button class="button">Call to Action</button>
            </div>
          </div>
        </div>
      </body>
      </html>
    `,
    diff_map: {
      "header": { original_id: "h1", new_id: "h1", before: "Basic Header", after: "Improved Header with better contrast" },
      "navigation": { original_id: "nav", new_id: "nav", before: "Simple list", after: "Accessible navigation with ARIA labels" }
    },
    applied_recommendations: [
      "Improved color contrast for accessibility",
      "Added semantic HTML structure",
      "Enhanced navigation with ARIA labels",
      "Better responsive layout"
    ]
  },
  generate: {
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Generated Wireframe from Brief</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; background: #f8f9fa; }
          .container { max-width: 1200px; margin: 0 auto; }
          .header { background: linear-gradient(135deg, #002B5B, #00509E); color: white; padding: 30px; border-radius: 12px; margin-bottom: 30px; text-align: center; }
          .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 30px; }
          .feature-card { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
          .cta-section { text-align: center; padding: 40px; background: white; border-radius: 12px; }
          .button { background: #00A6FB; color: white; padding: 15px 30px; border: none; border-radius: 6px; font-size: 16px; cursor: pointer; margin: 10px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Your App Name</h1>
            <p>Generated wireframe based on your requirements</p>
          </div>
          <div class="features">
            <div class="feature-card">
              <h3>Feature 1</h3>
              <p>Description of the first key feature</p>
            </div>
            <div class="feature-card">
              <h3>Feature 2</h3>
              <p>Description of the second key feature</p>
            </div>
            <div class="feature-card">
              <h3>Feature 3</h3>
              <p>Description of the third key feature</p>
            </div>
          </div>
          <div class="cta-section">
            <h2>Ready to Get Started?</h2>
            <p>This wireframe was generated based on your app requirements</p>
            <button class="button">Get Started</button>
            <button class="button" style="background: #6c757d;">Learn More</button>
          </div>
        </div>
      </body>
      </html>
    `,
    wireframe_data: {
      title: "Generated Wireframe",
      description: "Wireframe generated from brief requirements",
      components: [
        { type: "header", content: "App Header", style: "primary" },
        { type: "navigation", content: "Main Navigation", style: "secondary" },
        { type: "content", content: "Main Content Area", style: "default" },
        { type: "footer", content: "Footer", style: "muted" }
      ]
    },
    applied_recommendations: [
      "Modern responsive design",
      "Accessible color scheme",
      "Clear information hierarchy",
      "Mobile-first approach"
    ]
  }
};

// API Service class
class ApiService {
  async analyzeFull(file, persona, userPrompt) {
    if (config.DEMO_MODE) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      return demoData.analyze;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('persona', persona);
    formData.append('user_prompt', userPrompt);

    const response = await api.post(config.ENDPOINTS.ANALYZE_FULL, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  }

  async analyzeUrl(url, persona, userPrompt) {
    if (config.DEMO_MODE) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      return demoData.analyze;
    }

    const response = await api.post(config.ENDPOINTS.ANALYZE_URL, {
      url,
      persona,
      user_prompt: userPrompt,
    });

    return response.data;
  }

  async generateWireframe(params) {
    if (config.DEMO_MODE) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      if (params.brief) {
        return demoData.generate;
      } else {
        return demoData.regenerate;
      }
    }

    const formData = new FormData();
    
    if (params.image) {
      formData.append('image', params.image);
    }
    
    if (params.agent_outputs) {
      formData.append('agent_outputs', JSON.stringify(params.agent_outputs));
    }
    
    if (params.brief) {
      formData.append('brief', JSON.stringify(params.brief));
    }
    
    if (params.persona) {
      formData.append('persona', params.persona);
    }
    
    if (params.user_prompt) {
      formData.append('user_prompt', params.user_prompt);
    }

    const response = await api.post(config.ENDPOINTS.GENERATE_WIREFRAME, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  }
}

export const apiService = new ApiService();
