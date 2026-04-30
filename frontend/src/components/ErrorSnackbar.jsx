import { Snackbar, Alert } from "@mui/material";
import { useApp } from "../context/AppContext";

export default function ErrorSnackbar() {
  const { error, clearError } = useApp();

  return (
    <Snackbar open={!!error} autoHideDuration={4000} onClose={clearError}>
      <Alert severity="error">{error}</Alert>
    </Snackbar>
  );
}