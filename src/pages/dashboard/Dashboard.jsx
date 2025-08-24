import React from 'react'
import { Box, Typography } from '@mui/material';

const Dashboard = () => {
  return (
    <Box sx={{ textAlign: 'center' }}>
      <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
        Welcome To Dashboard
      </Typography>
    </Box>
  )
}

export default Dashboard
