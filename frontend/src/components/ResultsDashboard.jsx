import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ResultsDashboard = ({ results }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  // Transform prioritization data for the scatter chart
  const getPrioritizationData = () => {
    if (!results.prioritization) return [];
    
    return Object.entries(results.prioritization).map(([category, items]) => 
      items.map(item => ({
        x: item.impact || 0,
        y: item.effort || 0,
        name: item.recommendation || item.title,
        category,
        impact: item.impact || 0,
        effort: item.effort || 0,
      }))
    ).flat();
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Quick Wins': '#4CAF50',
      'Major Projects': '#FF9800',
      'Fill-ins': '#2196F3',
      'Thankless Tasks': '#9C27B0',
    };
    return colors[category] || '#666';
  };

  const getAgentIcon = (agent) => {
    const icons = {
      visual: '🎨',
      ux: '👤',
      accessibility: '♿',
      market: '📊',
    };
    return icons[agent.toLowerCase()] || '🤖';
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Box>
        {/* Summary Card */}
        <motion.div variants={itemVariants}>
          <Card sx={{ mb: 4, background: 'linear-gradient(135deg, #002B5B 0%, #00509E 100%)', color: 'white' }}>
            <CardContent>
              <Typography variant="h4" gutterBottom fontWeight={600}>
                Analysis Summary
              </Typography>
              <Typography variant="h6" sx={{ mb: 3 }}>
                {results.summary?.headline || 'Design Analysis Complete'}
              </Typography>
              
              {results.summary?.top_recommendations && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Top Recommendations:
                  </Typography>
                  <List>
                    {results.summary.top_recommendations.slice(0, 3).map((rec, index) => (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemIcon>
                          <CheckCircleIcon sx={{ color: '#00A6FB' }} />
                        </ListItemIcon>
                        <ListItemText primary={rec} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Agent Sections */}
        <motion.div variants={itemVariants}>
          <Typography variant="h5" gutterBottom fontWeight={600} sx={{ mb: 3 }}>
            Detailed Analysis
          </Typography>
          
          {results.agent_outputs && Object.entries(results.agent_outputs).map(([agent, data]) => (
            <Accordion key={agent} sx={{ mb: 2 }}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{ backgroundColor: 'primary.light', color: 'white' }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography variant="h4">{getAgentIcon(agent)}</Typography>
                  <Typography variant="h6" fontWeight={600}>
                    {agent.charAt(0).toUpperCase() + agent.slice(1)} Analysis
                  </Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Box sx={{ p: 2 }}>
                  {data.recommendations && (
                    <Box mb={3}>
                      <Typography variant="h6" gutterBottom color="primary">
                        Recommendations:
                      </Typography>
                      <List>
                        {data.recommendations.map((rec, index) => (
                          <ListItem key={index}>
                            <ListItemIcon>
                              <InfoIcon color="primary" />
                            </ListItemIcon>
                            <ListItemText primary={rec} />
                          </ListItem>
                        ))}
                      </List>
                    </Box>
                  )}
                  
                  {data.score && (
                    <Box mb={3}>
                      <Typography variant="h6" gutterBottom color="primary">
                        Score: {data.score}/10
                      </Typography>
                    </Box>
                  )}
                  
                  {data.details && (
                    <Typography variant="body1">
                      {data.details}
                    </Typography>
                  )}
                </Box>
              </AccordionDetails>
            </Accordion>
          ))}
        </motion.div>

        {/* Prioritization Quadrant */}
        {results.prioritization && (
          <motion.div variants={itemVariants}>
            <Card sx={{ mt: 4 }}>
              <CardContent>
                <Typography variant="h5" gutterBottom fontWeight={600}>
                  Prioritization Matrix
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Impact vs Effort analysis of recommendations
                </Typography>
                
                <Box sx={{ height: 400, width: '100%' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart
                      data={getPrioritizationData()}
                      margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        type="number" 
                        dataKey="x" 
                        name="Impact"
                        label={{ value: 'Impact', position: 'insideBottom', offset: -10 }}
                      />
                      <YAxis 
                        type="number" 
                        dataKey="y" 
                        name="Effort"
                        label={{ value: 'Effort', angle: -90, position: 'insideLeft' }}
                      />
                      <Tooltip 
                        cursor={{ strokeDasharray: '3 3' }}
                        formatter={(value, name, props) => [
                          value,
                          name === 'x' ? 'Impact' : 'Effort'
                        ]}
                        labelFormatter={(label, payload) => 
                          payload && payload[0] ? payload[0].payload.name : ''
                        }
                      />
                      <Scatter 
                        dataKey="y" 
                        fill="#00A6FB"
                        r={6}
                      />
                    </ScatterChart>
                  </ResponsiveContainer>
                </Box>
                
                {/* Legend */}
                <Box sx={{ display: 'flex', gap: 2, mt: 2, flexWrap: 'wrap' }}>
                  {['Quick Wins', 'Major Projects', 'Fill-ins', 'Thankless Tasks'].map((category) => (
                    <Chip
                      key={category}
                      label={category}
                      sx={{
                        backgroundColor: getCategoryColor(category),
                        color: 'white',
                        fontWeight: 600,
                      }}
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </Box>
    </motion.div>
  );
};

export default ResultsDashboard;
