//src/components/ReusableForm
import { Grid, Button, Box } from '@mui/material';
import FormWrapper from "./FormWrapper";
import FormInput from "./FormInput";

const ReusableForm = ({
  fields,
  onSubmit,
  submitButtonText = "Submit",
  submitButtonClass,
}) => {
  return (
    <FormWrapper onSubmit={onSubmit}>
      {fields.map((field, index) =>
        field.isGroup ? (
          <Grid container spacing={2} key={index} sx={{ mb: 1 }}>
            {field.fields.map((subField) => (
              <Grid
                item
                key={subField.name}
                xs={12}
                md={subField.className?.includes('col-md-3') ? 4 : 6}
              >
                <FormInput {...subField} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <FormInput key={field.name} {...field} />
        )
      )}

      {/* Submit Button */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="large"
          sx={{
            minWidth: 200,
            py: 1.5,
            fontWeight: 600,
            textTransform: 'none'
          }}
        >
          {submitButtonText}
        </Button>
      </Box>
    </FormWrapper>
  );
};

export default ReusableForm;
