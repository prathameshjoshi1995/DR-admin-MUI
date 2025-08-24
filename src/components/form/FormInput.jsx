//src/components/FormInput

//React
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { 
  TextField, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel, 
  FormHelperText, 
  InputAdornment, 
  IconButton,
  Button,
  Box
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

const FormInput = ({ name, label, type = "text", placeholder, onClick, options, className = "" }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === "password" && showPassword ? "text" : type;
  const inputBoxTypes = ["text", "email", "password", "number", "date"];

  if (type === "forgot-password") {
    return (
      <Box sx={{ width: '100%', textAlign: 'right', mb: 2 }}>
        <Button
          variant="text"
          color="primary"
          onClick={onClick}
          sx={{ textTransform: 'none', fontWeight: 600 }}
        >
          {label}
        </Button>
      </Box>
    );
  }

  if (type === "select") {
    return (
      <FormControl fullWidth error={!!errors[name]} sx={{ mb: 2 }}>
        <InputLabel>{label}</InputLabel>
        <Select
          {...register(name, { required: `${label} is required` })}
          label={label}
          defaultValue=""
        >
          <MenuItem value="">
            <em>Select {label}</em>
          </MenuItem>
          {options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
        {errors[name] && (
          <FormHelperText>{errors[name].message}</FormHelperText>
        )}
      </FormControl>
    );
  }

  if (inputBoxTypes.includes(type)) {
    return (
      <TextField
        fullWidth
        type={inputType}
        label={label}
        placeholder={placeholder || label}
        {...register(name, { required: `${label} is required` })}
        error={!!errors[name]}
        helperText={errors[name]?.message}
        sx={{ mb: 2 }}
        InputProps={type === "password" ? {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() => setShowPassword((prev) => !prev)}
                edge="end"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        } : undefined}
      />
    );
  }

  return null;
};

export default FormInput;
