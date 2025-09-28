import React from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import InfoIcon from '@mui/icons-material/Info';

const Home = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Hero Section */}
        <Box textAlign="center" mb={8}>
          <motion.div variants={itemVariants}>
            <Typography
              variant="h1"
              component="h1"
              gutterBottom
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                fontWeight: 700,
                background: 'linear-gradient(45deg, #002B5B 30%, #00A6FB 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 3,
              }}
            >
              AI-Powered Multimodal Design Analysis
            </Typography>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Typography
              variant="h5"
              color="text.secondary"
              sx={{ mb: 4, maxWidth: '800px', mx: 'auto' }}
            >
              Upload your design or enter a URL. Get instant feedback, competitor insights, and regenerated wireframes. Describe your requirements and get a wireframe ready for you.
            </Typography>
          </motion.div>

          {/* Demo Video Section */}
          <motion.div variants={itemVariants}>
            <Box
              sx={{
                position: 'relative',
                maxWidth: '800px',
                mx: 'auto',
                mb: 4,
                borderRadius: 2,
                overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(0, 43, 91, 0.2)',
              }}
            >
              <Box
                sx={{
                  width: '100%',
                  height: '400px',
                  backgroundColor: '#f5f5f5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: 2,
                }}
              >
                <PlayArrowIcon sx={{ fontSize: 60, color: 'primary.main' }} />
                <Typography variant="h6" color="text.secondary">
                  Demo Video Coming Soon
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Watch how our AI analyzes designs and generates insights
                </Typography>
              </Box>
            </Box>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants}>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/dashboard')}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  background: 'linear-gradient(45deg, #00A6FB 30%, #00509E 90%)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #00509E 30%, #002B5B 90%)',
                  },
                }}
              >
                Try Demo
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate('/about')}
                startIcon={<InfoIcon />}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  '&:hover': {
                    borderColor: 'primary.dark',
                    backgroundColor: 'primary.light',
                    color: 'white',
                  },
                }}
              >
                About Project
              </Button>
            </Box>
          </motion.div>
        </Box>

        {/* Features Section */}
        <motion.div variants={itemVariants}>
          <Typography
            variant="h3"
            textAlign="center"
            sx={{ mb: 6, fontWeight: 600 }}
          >
            Powerful Features
          </Typography>
          
          <Grid container spacing={4}>
            {[
              {
                title: 'Design Analysis',
                description: 'Get comprehensive feedback on visual design, UX patterns, and accessibility.',
                icon: '🎨',
              },
              {
                title: 'Market Insights',
                description: 'Understand competitor landscape and market positioning.',
                icon: '📊',
              },
              {
                title: 'Wireframe Generation',
                description: 'Generate improved wireframes based on AI recommendations.',
                icon: '🔧',
              },
              {
                title: 'Multi-Persona Support',
                description: 'Get insights tailored for designers, developers, and product managers.',
                icon: '👥',
              },
            ].map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      textAlign: 'center',
                      p: 3,
                      border: '1px solid #e0e0e0',
                      '&:hover': {
                        boxShadow: '0 8px 32px rgba(0, 43, 91, 0.15)',
                      },
                    }}
                  >
                    <CardContent>
                      <Typography variant="h2" sx={{ mb: 2 }}>
                        {feature.icon}
                      </Typography>
                      <Typography variant="h6" gutterBottom fontWeight={600}>
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>
    </motion.div>
  );
};

export default Home;
