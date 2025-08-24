import React from "react";
import { Modal, Box } from '@mui/material';
import Card from "../../../components/Card";

const GlobalModal = ({ children, closeModal }) => {
  return (
    <Modal
      open={true}
      onClose={closeModal}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2
      }}
    >
      <Box sx={{ 
        position: 'relative',
        maxWidth: '90vw',
        maxHeight: '90vh',
        overflow: 'auto'
      }}>
        <Card sx={{ 
          minWidth: { xs: 300, sm: 500 },
          maxWidth: 800,
          p: { xs: 2, sm: 3 }
        }}>
          {children}
        </Card>
      </Box>
    </Modal>
  );
};

export default GlobalModal;
