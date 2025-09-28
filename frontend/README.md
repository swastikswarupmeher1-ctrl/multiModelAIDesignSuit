# Multimodal AI Design Analysis Suite - Frontend

A React-based frontend application for the Multimodal AI Design Analysis Suite that provides comprehensive design analysis, wireframe generation, and regeneration capabilities.

## Features

- **Design Analysis**: Upload images or enter URLs to get AI-powered design feedback
- **Wireframe Regeneration**: Improve existing designs based on AI recommendations
- **Wireframe Generation**: Create wireframes from scratch using natural language descriptions
- **Multi-Persona Support**: Get insights tailored for designers, developers, and product managers
- **Interactive Dashboard**: Modern, responsive interface with smooth animations
- **Demo Mode**: Works offline with sample data when backend is unavailable

## Tech Stack

- **React 18** with Vite
- **Material-UI (MUI)** for components and theming
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Axios** for API communication
- **React Router** for navigation
- **jsPDF** for report generation

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Configuration

The application can be configured by modifying `src/config/config.js`:

- `API_BASE_URL`: Backend API URL (default: `http://localhost:8000`)
- `DEMO_MODE`: Enable demo mode for offline functionality
- `PERSONAS`: Available persona options for analysis

## Usage

### Demo Mode

To use the application in demo mode (without a backend):

1. Set `DEMO_MODE: true` in `src/config/config.js`
2. The application will use sample data for all API calls
3. All features will work offline with mock responses

### With Backend

To connect to a FastAPI backend:

1. Ensure your backend is running on the configured `API_BASE_URL`
2. Set `DEMO_MODE: false` in `src/config/config.js`
3. The application will make real API calls to your backend

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation component
│   ├── AnalyzeTab.jsx  # Analysis workflow
│   ├── RegenerateTab.jsx # Regeneration workflow
│   ├── GenerateTab.jsx # Generation workflow
│   └── ResultsDashboard.jsx # Results display
├── pages/              # Main application pages
│   ├── Home.jsx        # Landing page
│   ├── About.jsx       # About page
│   └── Dashboard.jsx   # Main dashboard
├── utils/              # Utility functions
│   └── apiService.js   # API communication
├── config/             # Configuration
│   └── config.js       # App configuration
├── demo/               # Demo data
│   └── sample_data/    # Sample JSON files
└── App.jsx            # Main application component
```

## API Integration

The frontend integrates with the following backend endpoints:

- `POST /analyze/full` - Analyze uploaded images
- `POST /analyze/url` - Analyze website URLs
- `POST /generate/wireframe` - Generate or regenerate wireframes

### Request Formats

**Analyze Full:**
```javascript
FormData {
  file: File,
  persona: string,
  user_prompt: string
}
```

**Analyze URL:**
```javascript
{
  url: string,
  persona: string,
  user_prompt: string
}
```

**Generate Wireframe:**
```javascript
FormData {
  image?: File,
  agent_outputs?: JSON,
  brief?: JSON,
  persona?: string,
  user_prompt?: string
}
```

## Features in Detail

### 1. Analyze Tab
- Upload images or enter URLs
- Select persona for tailored analysis
- Add custom prompts for specific focus areas
- View comprehensive results with:
  - Summary with top recommendations
  - Detailed agent analysis (Visual, UX, Accessibility, Market)
  - Prioritization matrix (Impact vs Effort)
  - Download results as JSON

### 2. Regenerate Tab
- Upload design images
- Optionally upload previous agent outputs
- Generate improved wireframes
- Preview HTML output
- View diff map of changes
- Download wireframe files

### 3. Generate Tab
- Create wireframes from natural language descriptions
- Specify app purpose, target persona, color scheme
- Define core user flows
- Generate complete wireframes from scratch

## Styling and Theme

The application uses a deep blue/sea-inspired theme:
- Primary: `#002B5B` (Deep Blue)
- Secondary: `#00509E` (Medium Blue)  
- Accent: `#00A6FB` (Light Blue)
- Background: `#F8FAFC` (Light Gray)

## Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New Features

1. Create components in `src/components/`
2. Add pages in `src/pages/`
3. Update routing in `App.jsx`
4. Add API methods in `apiService.js`
5. Update configuration in `config.js`

## Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Environment Variables

You can set environment variables for different deployments:

```bash
VITE_API_BASE_URL=http://your-backend-url.com
VITE_DEMO_MODE=false
```

## Troubleshooting

### Common Issues

1. **Backend Connection Issues**
   - Check if backend is running
   - Verify API_BASE_URL in config
   - Enable DEMO_MODE for offline testing

2. **File Upload Issues**
   - Check file size limits
   - Verify supported file formats
   - Check browser console for errors

3. **Styling Issues**
   - Clear browser cache
   - Check Material-UI theme configuration
   - Verify CSS imports

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of the Multimodal AI Design Analysis Suite.