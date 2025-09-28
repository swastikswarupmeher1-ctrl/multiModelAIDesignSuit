import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Alert,
  Chip,
} from '@mui/material';
import {
  AutoAwesome as AutoAwesomeIcon,
  Download as DownloadIcon,
  Preview as PreviewIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { config } from '../config/config';
import { apiService } from '../utils/apiService';

const GenerateTab = () => {
  const [appPurpose, setAppPurpose] = useState('');
  const [targetPersona, setTargetPersona] = useState('designer');
  const [colorScheme, setColorScheme] = useState('');
  const [coreFlows, setCoreFlows] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      if (!appPurpose.trim()) {
        throw new Error('Please describe the app purpose');
      }

      const briefData = {
        app_purpose: appPurpose,
        target_persona: targetPersona,
        color_scheme: colorScheme,
        core_flows: coreFlows,
      };

      const response = await apiService.generateWireframe({
        brief: briefData,
      });
      
      setResults(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadJson = () => {
    if (results) {
      const dataStr = JSON.stringify(results, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      const exportFileDefaultName = 'generated_wireframe.json';
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
    }
  };

  const handleDownloadHtml = () => {
    if (results && results.html) {
      const blob = new Blob([results.html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', url);
      linkElement.setAttribute('download', 'generated_wireframe.html');
      linkElement.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight={600} color="primary">
        Generate from Brief
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Describe your app requirements and generate a wireframe from scratch
      </Typography>

      {/* Brief Form */}
      <Card sx={{ p: 4, mb: 4 }}>
        <Typography variant="h6" gutterBottom color="primary">
          App Requirements
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="App Purpose"
              placeholder="Describe what your app does and its main goals..."
              value={appPurpose}
              onChange={(e) => setAppPurpose(e.target.value)}
              multiline
              rows={3}
              variant="outlined"
              required
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Target Persona</InputLabel>
              <Select
                value={targetPersona}
                label="Target Persona"
                onChange={(e) => setTargetPersona(e.target.value)}
              >
                {config.PERSONAS.map((p) => (
                  <MenuItem key={p.value} value={p.value}>
                    {p.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Color Scheme"
              placeholder="e.g., Blue and white, Material Design colors..."
              value={colorScheme}
              onChange={(e) => setColorScheme(e.target.value)}
              variant="outlined"
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Core User Flows"
              placeholder="Describe the main user journeys and interactions..."
              value={coreFlows}
              onChange={(e) => setCoreFlows(e.target.value)}
              multiline
              rows={4}
              variant="outlined"
            />
          </Grid>
        </Grid>
      </Card>

      {/* Generate Button */}
      <Box textAlign="center" mb={4}>
        <Button
          variant="contained"
          size="large"
          onClick={handleGenerate}
          disabled={loading || !appPurpose.trim()}
          startIcon={<AutoAwesomeIcon />}
          sx={{
            px: 6,
            py: 2,
            fontSize: '1.1rem',
            fontWeight: 600,
            background: 'linear-gradient(45deg, #00A6FB 30%, #00509E 90%)',
            '&:hover': {
              background: 'linear-gradient(45deg, #00509E 30%, #002B5B 90%)',
            },
          }}
        >
          {loading ? (
            <>
              <CircularProgress size={20} sx={{ mr: 1 }} />
              Generating...
            </>
          ) : (
            'Generate Wireframe'
          )}
        </Button>
      </Box>

      {/* Error Display */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Results Display */}
      {results && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom fontWeight={600} color="primary">
                Generated Wireframe
              </Typography>
              
              {results.html && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Preview
                  </Typography>
                  <Box
                    sx={{
                      border: '1px solid #e0e0e0',
                      borderRadius: 1,
                      height: '500px',
                      overflow: 'auto',
                    }}
                  >
                    <iframe
                      srcDoc={results.html}
                      style={{
                        width: '100%',
                        height: '100%',
                        border: 'none',
                      }}
                      title="Generated Wireframe Preview"
                    />
                  </Box>
                </Box>
              )}

              {results.wireframe_data && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Wireframe Data
                  </Typography>
                  <Box
                    sx={{
                      backgroundColor: '#f5f5f5',
                      p: 2,
                      borderRadius: 1,
                      maxHeight: '300px',
                      overflow: 'auto',
                    }}
                  >
                    <pre style={{ margin: 0, fontSize: '0.875rem' }}>
                      {JSON.stringify(results.wireframe_data, null, 2)}
                    </pre>
                  </Box>
                </Box>
              )}

              {results.applied_recommendations && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Applied Design Principles
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {results.applied_recommendations.map((rec, index) => (
                      <Chip
                        key={index}
                        label={rec}
                        color="primary"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Download Buttons */}
          <Box textAlign="center" mt={4}>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={handleDownloadJson}
              sx={{ mr: 2 }}
            >
              Download JSON
            </Button>
            <Button
              variant="outlined"
              startIcon={<PreviewIcon />}
              onClick={handleDownloadHtml}
              disabled={!results.html}
            >
              Download HTML
            </Button>
          </Box>
        </motion.div>
      )}
    </Box>
  );
};

export default GenerateTab;
