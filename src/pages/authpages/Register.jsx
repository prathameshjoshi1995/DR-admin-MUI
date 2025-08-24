// src/pages/authpages/Register.jsx

//React
import { useEffect } from "react";

//Libraries
import { useNavigate } from "react-router-dom";
import { Box, Typography, Divider, Link } from '@mui/material';

//Scripts
import Card from "../../components/Card";
import ReusableForm from "../../components/form/ReusableForm";

import { signUpUser } from "../../services/Api";
import { notify } from "../../utils/Notify";
import { RegisterFields } from "../../utils/FormFields";

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = async (data) => {
    try {
      const response = await signUpUser(
        data.clinicName,
        data.doctorName,
        data.email,
        data.phone,
        data.password,
      );

      if (response.data.status) {
        notify("Registration successful", "success");
        navigate("/login");
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      notify(error.message, "error");
    }
  };

  useEffect(() => {
    localStorage.clear();
  }, []);

  return (
    <Card sx={{ p: { xs: 3, md: 4 } }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h4" component="h2" sx={{ color: 'primary.main', fontWeight: 'bold', mb: 1 }}>
          Clinic Registration
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Create your account to get started
        </Typography>
      </Box>

      <ReusableForm
        fields={RegisterFields}
        onSubmit={handleRegister}
        submitButtonText="Create Account"
      />

      <Box sx={{ textAlign: 'center', mt: 4, pt: 3 }}>
        <Divider sx={{ mb: 3 }} />
        <Typography variant="body2" color="text.secondary">
          Already have an account?{" "}
          <Link
            href="/login"
            color="primary"
            sx={{ fontWeight: 600, textDecoration: 'none' }}
          >
            Sign In
          </Link>
        </Typography>
      </Box>
    </Card>
  );
};

export default Register;
