// src/pages/authpages/Login.jsx

//React
import { useEffect } from "react";

//Libraries
import { useNavigate } from "react-router-dom";
import { Box, Typography, Divider, Link } from '@mui/material';

//Scripts
import Card from "../../components/Card";
import ReusableForm from "../../components/form/ReusableForm";

import { verifyUser, getUserDetails } from "../../services/Api";
import { notify } from "../../utils/Notify";
import { LoginFields } from "../../utils/FormFields";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = async (data) => {
    try {
      const response = await verifyUser(data.username, data.password);

      if (response.data.status) {
        localStorage.setItem("dh_token", response.data.token);

        notify("Login successful", "success");
        navigate("/dashboard");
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
          Login
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Sign in to your account
        </Typography>
      </Box>

      <ReusableForm
        fields={LoginFields}
        onSubmit={handleLogin}
        submitButtonText="Login"
      />

      <Box sx={{ textAlign: 'center', mt: 4, pt: 3 }}>
        <Divider sx={{ mb: 3 }} />
        <Typography variant="body2" color="text.secondary">
          Don't have an account?{" "}
          <Link
            href="/register"
            color="primary"
            sx={{ fontWeight: 600, textDecoration: 'none' }}
          >
            Register
          </Link>
        </Typography>
      </Box>
    </Card>
  );
};

export default Login;
