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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Tabs,
  Tab,
} from '@mui/material';
import {
  Upload as UploadIcon,
  Download as DownloadIcon,
  Preview as PreviewIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { config } from '../config/config';
import { apiService } from '../utils/apiService';

const RegenerateTab = () => {
  const [designFile, setDesignFile] = useState(null);
  const [agentOutputs, setAgentOutputs] = useState(null);
  const [persona, setPersona] = useState('designer');
  const [userPrompt, setUserPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [activePreviewTab, setActivePreviewTab] = useState(0);

  const handleDesignFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setDesignFile(file);
      setError(null);
    }
  };

  const handleAgentOutputsUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const jsonData = JSON.parse(e.target.result);
          setAgentOutputs(jsonData);
          setError(null);
        } catch (err) {
          setError('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleRegenerate = async () => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      if (!designFile) {
        throw new Error('Please upload a design image');
      }

      const response = await apiService.generateWireframe({
        image: designFile,
        agent_outputs: agentOutputs,
        persona,
        user_prompt: userPrompt,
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
      const exportFileDefaultName = 'wireframe_results.json';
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
      linkElement.setAttribute('download', 'wireframe.html');
      linkElement.click();
      URL.revokeObjectURL(url);
    }
  };

  const previewTabs = [
    { label: 'HTML Preview', content: 'preview' },
    { label: 'Diff Map', content: 'diff' },
    { label: 'Applied Recommendations', content: 'recommendations' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight={600} color="primary">
        Wireframe Regeneration
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Upload a design image and agent outputs to generate an improved wireframe
      </Typography>

      {/* Upload Section */}
      <Grid container spacing={4} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3, border: '2px dashed #e0e0e0' }}>
            <Box textAlign="center">
              <UploadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Upload Design Image
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                The original design to be analyzed
              </Typography>
              <Button
                variant="contained"
                component="label"
                startIcon={<UploadIcon />}
              >
                Choose Design File
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleDesignFileUpload}
                />
              </Button>
              {designFile && (
                <Box mt={2}>
                  <Chip
                    label={designFile.name}
                    color="primary"
                    onDelete={() => setDesignFile(null)}
                  />
                </Box>
              )}
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3, border: '2px dashed #e0e0e0' }}>
            <Box textAlign="center">
              <UploadIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Upload Agent Outputs (Optional)
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                JSON file with previous analysis results
              </Typography>
              <Button
                variant="outlined"
                component="label"
                startIcon={<UploadIcon />}
              >
                Choose JSON File
                <input
                  type="file"
                  hidden
                  accept=".json"
                  onChange={handleAgentOutputsUpload}
                />
              </Button>
              {agentOutputs && (
                <Box mt={2}>
                  <Chip
                    label="Agent outputs loaded"
                    color="secondary"
                    onDelete={() => setAgentOutputs(null)}
                  />
                </Box>
              )}
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Configuration */}
      <Grid container spacing={4} sx={{ mb: 4 }}>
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
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="User Prompt (Optional)"
            placeholder="Describe specific improvements you want..."
            value={userPrompt}
            onChange={(e) => setUserPrompt(e.target.value)}
            multiline
            rows={3}
            variant="outlined"
          />
        </Grid>
      </Grid>

      {/* Regenerate Button */}
      <Box textAlign="center" mb={4}>
        <Button
          variant="contained"
          size="large"
          onClick={handleRegenerate}
          disabled={loading || !designFile}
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
              Regenerating...
            </>
          ) : (
            'Regenerate Wireframe'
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
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs
                value={activePreviewTab}
                onChange={(e, newValue) => setActivePreviewTab(newValue)}
                aria-label="preview tabs"
              >
                {previewTabs.map((tab, index) => (
                  <Tab key={index} label={tab.label} />
                ))}
              </Tabs>
            </Box>

            <Box sx={{ p: 3 }}>
              {activePreviewTab === 0 && results.html && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Wireframe Preview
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
                      title="Wireframe Preview"
                    />
                  </Box>
                </Box>
              )}

              {activePreviewTab === 1 && results.diff_map && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Element Changes
                  </Typography>
                  <TableContainer component={Paper}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Original ID</TableCell>
                          <TableCell>New ID</TableCell>
                          <TableCell>Before</TableCell>
                          <TableCell>After</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {Object.entries(results.diff_map).map(([key, value]) => (
                          <TableRow key={key}>
                            <TableCell>{value.original_id || '-'}</TableCell>
                            <TableCell>{value.new_id || '-'}</TableCell>
                            <TableCell>{value.before || '-'}</TableCell>
                            <TableCell>{value.after || '-'}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              )}

              {activePreviewTab === 2 && results.applied_recommendations && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Applied Recommendations
                  </Typography>
                  <List>
                    {results.applied_recommendations.map((rec, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <CheckCircleIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={rec} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}
            </Box>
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

export default RegenerateTab;
