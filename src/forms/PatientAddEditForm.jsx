// src/forms/PatientAddEditForm.jsx

//React
import { useEffect } from "react";

//Libraries
import { useNavigate } from "react-router-dom";
import { Box, Typography, IconButton } from '@mui/material';
import { Close } from '@mui/icons-material';

//Scripts
import ReusableForm from "../components/form/ReusableForm";
import { createPatient } from "../services/Api";
import { notify } from "../utils/Notify";
import { PatientAddEditFields } from "../utils/FormFields";

const PatientAddEditForm = ({closeModal}) => {
  const navigate = useNavigate();

  const handlePatientAddEdit = async (data) => {
    try {
      const response = await createPatient(
        data.name,
        data.email,
        data.phone,
        data.gender,
        data.dob,
        data.height,
        data.weight,
        data.bloodGroup,
        data.occupation,
        data.allergies,
        data.city
      );

      if (response.data.status) {
        notify("Info Added successfully", "success");
        navigate("/patients");
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      notify(error.message, "error");
    }
  };

  useEffect(() => {}, []);

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Typography 
          variant="h4" 
          component="h2" 
          sx={{ 
            color: 'primary.main', 
            fontWeight: 'bold',
            flex: 1,
            textAlign: 'center'
          }}
        >
          Patient Details
        </Typography>
        <IconButton 
          onClick={() => closeModal()}
          sx={{ color: 'text.secondary' }}
        >
          <Close />
        </IconButton>
      </Box>

      <ReusableForm 
        fields={PatientAddEditFields}
        onSubmit={handlePatientAddEdit}
        submitButtonText="Create Patient"
      />
    </Box>
  );
};

export default PatientAddEditForm;
