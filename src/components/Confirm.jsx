// src/components/Confirm.jsx

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  CircularProgress
} from '@mui/material';

const Confirm = ({
  isOpen,
  loading = false,
  title,
  content,
  onConfirm,
  onClose,
  cancel = "Cancel",
  confirm = "Confirm"
}) => {
  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <Typography>{content}</Typography>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={onClose}
          disabled={loading}
          color="inherit"
        >
          {cancel}
        </Button>
        <Button
          onClick={onConfirm}
          disabled={loading}
          color="error"
          variant="contained"
          startIcon={loading && <CircularProgress size={16} />}
        >
          {confirm}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default Confirm;
