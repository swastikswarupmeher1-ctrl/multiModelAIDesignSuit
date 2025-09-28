import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Chip,
  Avatar,
} from '@mui/material';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  const techStack = [
    'Django/DRF',
    'FastAPI',
    'React',
    'Streamlit',
    'OpenRouter',
    'FAISS',
    'Material-UI',
    'Framer Motion',
  ];

  const teamMembers = [
    {
      name: 'AI Design Team',
      role: 'Development Team',
      avatar: '🤖',
    },
    {
      name: 'UX Research Team',
      role: 'User Experience',
      avatar: '👥',
    },
    {
      name: 'Backend Team',
      role: 'API Development',
      avatar: '⚙️',
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Header */}
        <motion.div variants={itemVariants}>
          <Box textAlign="center" mb={8}>
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(45deg, #002B5B 30%, #00A6FB 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 3,
              }}
            >
              About Our Project
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ maxWidth: '800px', mx: 'auto' }}
            >
              A comprehensive AI-powered platform for design analysis and wireframe generation
            </Typography>
          </Box>
        </motion.div>

        {/* Project Description */}
        <motion.div variants={itemVariants}>
          <Card sx={{ mb: 6, p: 4 }}>
            <CardContent>
              <Typography variant="h4" gutterBottom fontWeight={600} color="primary">
                Project Overview
              </Typography>
              <Typography variant="body1" paragraph>
                The Multimodal AI Design Analysis Suite is an innovative platform that leverages 
                artificial intelligence to provide comprehensive design feedback and generate 
                improved wireframes. Our system combines multiple AI agents to analyze designs 
                from various perspectives including visual design, user experience, accessibility, 
                and market positioning.
              </Typography>
              <Typography variant="body1" paragraph>
                The platform supports multiple input methods including image uploads and URL analysis, 
                making it versatile for different use cases. Users can get instant feedback tailored 
                to their specific persona and requirements, with the ability to regenerate wireframes 
                based on AI recommendations.
              </Typography>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tech Stack */}
        <motion.div variants={itemVariants}>
          <Box mb={6}>
            <Typography variant="h4" gutterBottom fontWeight={600} textAlign="center" mb={4}>
              Technology Stack
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center' }}>
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <Chip
                    label={tech}
                    sx={{
                      backgroundColor: 'primary.light',
                      color: 'white',
                      fontWeight: 600,
                      px: 2,
                      py: 1,
                      fontSize: '1rem',
                      '&:hover': {
                        backgroundColor: 'primary.main',
                      },
                    }}
                  />
                </motion.div>
              ))}
            </Box>
          </Box>
        </motion.div>

        {/* Team Section */}
        <motion.div variants={itemVariants}>
          <Typography variant="h4" gutterBottom fontWeight={600} textAlign="center" mb={4}>
            Our Team
          </Typography>
          <Grid container spacing={4}>
            {teamMembers.map((member, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card
                    sx={{
                      textAlign: 'center',
                      p: 3,
                      border: '1px solid #e0e0e0',
                      '&:hover': {
                        boxShadow: '0 8px 32px rgba(0, 43, 91, 0.15)',
                      },
                    }}
                  >
                    <CardContent>
                      <Avatar
                        sx={{
                          width: 80,
                          height: 80,
                          mx: 'auto',
                          mb: 2,
                          fontSize: '2rem',
                          backgroundColor: 'primary.light',
                        }}
                      >
                        {member.avatar}
                      </Avatar>
                      <Typography variant="h6" gutterBottom fontWeight={600}>
                        {member.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {member.role}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Features Highlight */}
        <motion.div variants={itemVariants}>
          <Box mt={8} textAlign="center">
            <Typography variant="h4" gutterBottom fontWeight={600} mb={4}>
              Key Features
            </Typography>
            <Grid container spacing={3}>
              {[
                'Multi-modal AI Analysis',
                'Real-time Design Feedback',
                'Wireframe Generation',
                'Accessibility Assessment',
                'Market Intelligence',
                'Persona-based Insights',
              ].map((feature, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card
                      sx={{
                        p: 2,
                        textAlign: 'center',
                        border: '1px solid #e0e0e0',
                        '&:hover': {
                          backgroundColor: 'primary.light',
                          color: 'white',
                        },
                      }}
                    >
                      <Typography variant="h6" fontWeight={600}>
                        {feature}
                      </Typography>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Box>
        </motion.div>
      </Container>
    </motion.div>
  );
};

export default About;
