// src/pages/authpages/ForgotPassword.jsx

//React
import { useState, useEffect } from "react";

//Libraries
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button, Link } from '@mui/material';

//Scripts
import Card from "../../components/Card";
import ReusableForm from "../../components/form/ReusableForm";
import { notify } from "../../utils/Notify";

// Example service calls (replace with your actual API services)
import { generateOtp, verifyOtp, updateUserPassword } from "../../services/Api";

// Example form field configs (create these in utils/FormFields.js)
import {
  ForgotUsernameFields,
  OtpFields,
  ResetPasswordFields,
} from "../../utils/FormFields";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [stage, setStage] = useState(1); // 1 = username, 2 = otp, 3 = reset password
  const [formData, setFormData] = useState({
    username: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  // ---------- Stage 1: Submit Username ----------
  const handleUsernameSubmit = async (data) => {
    try {
      setFormData((prev) => ({ ...prev, username: data.username }));
      const response = await generateOtp(data.username);

      if (response.data.status) {
        notify("OTP sent successfully", "success");
        setStage(2);
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      notify(error.message, "error");
    }
  };

  // ---------- Stage 2: Verify OTP ----------
  const handleOtpSubmit = async (data) => {
    try {
      setFormData((prev) => ({ ...prev, otp: data.otp }));
      const response = await verifyOtp(formData.username, data.otp);

      if (response.data.status) {
        localStorage.setItem("dh_token", response.data.token);
        notify("OTP verified successfully", "success");
        setStage(3);
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      notify(error.message, "error");
    }
  };

  // ---------- Stage 3: Reset Password ----------
  const handlePasswordSubmit = async (data) => {
    try {
      if (data.newPassword !== data.confirmPassword) {
        throw new Error("Passwords do not match");
      }

      const response = await updateUserPassword(data.newPassword);

      if (response.data.status) {
        notify("Password reset successful", "success");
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

  // ---------- Render Form by Stage ----------
  const renderForm = () => {
    if (stage === 1) {
      return (
        <>
          <ReusableForm
            fields={ForgotUsernameFields}
            onSubmit={handleUsernameSubmit}
            submitButtonText="Next"
            submitButtonClass="btn btn-primary w-100 py-2 mt-3 fw-semibold"
          />

          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Link href="/login" sx={{ fontWeight: 600 }}>
              Back to Login
            </Link>
          </Box>
        </>
      );
    }

    if (stage === 2) {
      return (
        <>
          <ReusableForm
            fields={OtpFields}
            onSubmit={handleOtpSubmit}
            submitButtonText="Verify OTP"
            submitButtonClass="btn btn-primary w-100 mt-3 py-2 fw-semibold"
          />
          <Button
            variant="outlined"
            fullWidth
            onClick={() => setStage(1)}
            sx={{ mt: 3, borderRadius: 2 }}
          >
            ← Back
          </Button>
        </>
      );
    }

    if (stage === 3) {
      return (
        <ReusableForm
          fields={ResetPasswordFields}
          onSubmit={handlePasswordSubmit}
          submitButtonText="Reset Password"
          submitButtonClass="btn btn-primary w-100 py-2 mt-3 fw-semibold"
        />
      );
    }
  };

  return (
    <Card sx={{ p: { xs: 3, md: 4 } }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h4" component="h2" sx={{ color: 'primary.main', fontWeight: 'bold', mb: 1 }}>
          Forgot Password
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {stage === 1 && "Enter your registered username"}
          {stage === 2 && "Enter the OTP sent to your email/phone"}
          {stage === 3 && "Enter your new password"}
        </Typography>
      </Box>
      {renderForm()}
    </Card>
  );
};

export default ForgotPassword;
