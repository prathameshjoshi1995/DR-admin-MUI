import React from "react";
import { Box, Typography, Button } from '@mui/material';
import { PersonAdd } from '@mui/icons-material';

import PatientAddEditForm from "../../forms/PatientAddEditForm";
import PatientsTable from "./PatientsTable";
import { useOutletContext } from "react-router-dom";

const Patients = () => {
  const { openModal } = useOutletContext();

  // const [reloadCounter, setReloadCounter] = useState(0);

  return (
    <Box>
      <Typography variant="h3" component="h1" sx={{ mb: 3, fontWeight: 'bold', color: 'text.primary' }}>
        Patients
      </Typography>
      <Button
        variant="contained"
        color="primary"
        startIcon={<PersonAdd />}
        onClick={() => openModal(PatientAddEditForm)}
        sx={{ 
          mb: 3,
          textTransform: 'none',
          fontWeight: 500,
          px: 3,
          py: 1.5
        }}
      >
        Create Patient
      </Button>
      <PatientsTable />
    </Box>
  );
};

export default Patients;
