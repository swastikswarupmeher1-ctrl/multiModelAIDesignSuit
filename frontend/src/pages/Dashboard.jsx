import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Tabs,
  Tab,
  Paper,
} from '@mui/material';
import { motion } from 'framer-motion';
import AnalyzeTab from '../components/AnalyzeTab';
import RegenerateTab from '../components/RegenerateTab';
import GenerateTab from '../components/GenerateTab';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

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

  const tabs = [
    { label: '🔍 Analyze', component: AnalyzeTab },
    { label: '🔄 Regenerate', component: RegenerateTab },
    { label: '✨ Generate', component: GenerateTab },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <motion.div variants={itemVariants}>
          <Box mb={4}>
            <Typography
              variant="h3"
              component="h1"
              gutterBottom
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(45deg, #002B5B 30%, #00A6FB 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textAlign: 'center',
              }}
            >
              AI Design Analysis Dashboard
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              textAlign="center"
              sx={{ mb: 4 }}
            >
              Choose your workflow to get started
            </Typography>
          </Box>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              variant="fullWidth"
              sx={{
                backgroundColor: 'primary.main',
                '& .MuiTab-root': {
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  py: 2,
                  '&.Mui-selected': {
                    color: 'white',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                },
                '& .MuiTabs-indicator': {
                  backgroundColor: '#00A6FB',
                  height: 3,
                },
              }}
            >
              {tabs.map((tab, index) => (
                <Tab key={index} label={tab.label} />
              ))}
            </Tabs>

            <Box sx={{ p: 4, minHeight: '600px' }}>
              {tabs[activeTab] && (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {React.createElement(tabs[activeTab].component)}
                </motion.div>
              )}
            </Box>
          </Paper>
        </motion.div>
      </Container>
    </motion.div>
  );
};

export default Dashboard;
