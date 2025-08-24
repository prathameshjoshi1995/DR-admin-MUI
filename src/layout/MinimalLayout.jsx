// src/layout/MinimalLayout.jsx
import { Outlet } from "react-router-dom";
import { Container, Grid, Box } from '@mui/material';
import Lottie from "lottie-react";
import FormImage from "../assets/animations/FormImage.json";

const MinimalLayout = () => {
  return (
    <Box sx={{ 
      minHeight: '100vh', 
      backgroundColor: 'background.default',
      display: 'flex',
      alignItems: 'center',
      py: { xs: 2, lg: 0 }
    }}>
      <Container maxWidth="xl">
        <Grid container alignItems="center" justifyContent="center">
          {/* Lottie Section */}
          <Grid item lg={6} sx={{ display: { xs: 'none', lg: 'block' } }}>
            <Box sx={{ textAlign: 'left' }}>
              <Lottie
                animationData={FormImage}
                loop
                autoplay
                style={{ width: "100%", maxWidth: "580px" }}
              />
            </Box>
          </Grid>

          {/* Form Section */}
          <Grid item xs={12} lg={6} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ width: '100%', maxWidth: '500px' }}>
              <Outlet />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default MinimalLayout;
