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
  ToggleButton,
  ToggleButtonGroup,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Alert,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  Upload as UploadIcon,
  Link as LinkIcon,
  Download as DownloadIcon,
  ExpandMore as ExpandMoreIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { config } from '../config/config';
import { apiService } from '../utils/apiService';
import ResultsDashboard from './ResultsDashboard';

const AnalyzeTab = () => {
  const [inputType, setInputType] = useState('image');
  const [selectedFile, setSelectedFile] = useState(null);
  const [url, setUrl] = useState('');
  const [persona, setPersona] = useState('designer');
  const [userPrompt, setUserPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleInputTypeChange = (event, newInputType) => {
    if (newInputType !== null) {
      setInputType(newInputType);
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      let response;
      if (inputType === 'image') {
        if (!selectedFile) {
          throw new Error('Please select an image file');
        }
        response = await apiService.analyzeFull(selectedFile, persona, userPrompt);
      } else {
        if (!url.trim()) {
          throw new Error('Please enter a valid URL');
        }
        response = await apiService.analyzeUrl(url, persona, userPrompt);
      }
      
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
      const exportFileDefaultName = 'analysis_results.json';
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight={600} color="primary">
        Design Analysis
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Upload an image or enter a URL to get comprehensive AI-powered design analysis
      </Typography>

      {/* Input Type Toggle */}
      <Box mb={4}>
        <Typography variant="h6" gutterBottom>
          Input Method
        </Typography>
        <ToggleButtonGroup
          value={inputType}
          exclusive
          onChange={handleInputTypeChange}
          aria-label="input type"
          sx={{ mb: 3 }}
        >
          <ToggleButton value="image" aria-label="image upload">
            <UploadIcon sx={{ mr: 1 }} />
            Upload Image
          </ToggleButton>
          <ToggleButton value="url" aria-label="url input">
            <LinkIcon sx={{ mr: 1 }} />
            Enter URL
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Input Section */}
      <Grid container spacing={4} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          {inputType === 'image' ? (
            <Card sx={{ p: 3, border: '2px dashed #e0e0e0' }}>
              <Box textAlign="center">
                <UploadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  Upload Design Image
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Supported formats: JPG, PNG, GIF, WebP
                </Typography>
                <Button
                  variant="contained"
                  component="label"
                  startIcon={<UploadIcon />}
                >
                  Choose File
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleFileUpload}
                  />
                </Button>
                {selectedFile && (
                  <Box mt={2}>
                    <Chip
                      label={selectedFile.name}
                      color="primary"
                      onDelete={() => setSelectedFile(null)}
                    />
                  </Box>
                )}
              </Box>
            </Card>
          ) : (
            <TextField
              fullWidth
              label="Website URL"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              variant="outlined"
              sx={{ mb: 2 }}
            />
          )}
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Persona</InputLabel>
            <Select
              value={persona}
              label="Persona"
              onChange={(e) => setPersona(e.target.value)}
            >
              {config.PERSONAS.map((p) => (
                <MenuItem key={p.value} value={p.value}>
                  {p.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="User Prompt (Optional)"
            placeholder="Describe what you want to focus on..."
            value={userPrompt}
            onChange={(e) => setUserPrompt(e.target.value)}
            multiline
            rows={3}
            variant="outlined"
          />
        </Grid>
      </Grid>

      {/* Analyze Button */}
      <Box textAlign="center" mb={4}>
        <Button
          variant="contained"
          size="large"
          onClick={handleAnalyze}
          disabled={loading || (inputType === 'image' && !selectedFile) || (inputType === 'url' && !url.trim())}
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
              Analyzing...
            </>
          ) : (
            'Run Analysis'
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
          <ResultsDashboard results={results} />
          
          <Box textAlign="center" mt={4}>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={handleDownloadJson}
              sx={{ mr: 2 }}
            >
              Download JSON
            </Button>
          </Box>
        </motion.div>
      )}
    </Box>
  );
};

export default AnalyzeTab;
