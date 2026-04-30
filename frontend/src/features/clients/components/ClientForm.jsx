import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  IconButton,
  Snackbar,
  Alert,
  Stack,
  Divider,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function ClientForm({ onSubmit, initialData }) {
  const [name, setName] = useState(initialData?.name || "");
  const [email, setEmail] = useState(initialData?.email || "");
  const [addresses, setAddresses] = useState(
    initialData?.addresses?.length
      ? initialData.addresses
      : [{ street: "", city: "" }]
  );

  const [errors, setErrors] = useState({});
  const [openSnack, setOpenSnack] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) newErrors.name = "El nombre es requerido";

    if (!email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email inválido";
    }

    addresses.forEach((addr, index) => {
      if (!addr.street) {
        newErrors[`street-${index}`] = "Calle requerida";
      }
      if (!addr.city) {
        newErrors[`city-${index}`] = "Ciudad requerida";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addAddress = () => {
    setAddresses([...addresses, { street: "", city: "" }]);
  };

  const updateAddress = (index, field, value) => {
    const updated = [...addresses];
    updated[index][field] = value;
    setAddresses(updated);
  };

  const removeAddress = (index) => {
    if (addresses.length === 1) return;
    setAddresses(addresses.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!validate()) return;

    onSubmit({ name, email, addresses });

    setOpenSnack(true);
  };

  return (
    <Box maxWidth={720} mx="auto">
  <Paper
    elevation={4}
    sx={{
      p: 4,
      borderRadius: 3,
    }}
  >
    {/* HEADER */}
    <Box mb={3}>
      <Typography variant="h5" fontWeight="bold">
        Información del Cliente
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Completa los datos básicos y agrega direcciones
      </Typography>
    </Box>

    <Divider sx={{ mb: 3 }} />

    {/* DATOS CLIENTE */}
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <TextField
          label="Nombre"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={!!errors.name}
          helperText={errors.name}
        />
      </Grid>

      <Grid item xs={12}>
        <TextField
          label="Email"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={!!errors.email}
          helperText={errors.email}
        />
      </Grid>
    </Grid>

    {/* DIRECCIONES */}
    <Box mt={5}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={2}  
        sx={{ gap: 2, marginY: 2 }}
      >
        <Typography variant="h6">Direcciones</Typography>

        <Button variant="outlined" size="small" onClick={addAddress} >
          + Agregar
        </Button>
      </Stack>

      {addresses.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          No hay direcciones agregadas
        </Typography>
      )}

      <Stack spacing={2}>
        {addresses.map((addr, index) => (
          <Paper
            key={index}
            sx={{
              p: 2,
              borderRadius: 2,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={5}>
                <TextField
                  label="Calle"
                  fullWidth
                  value={addr.street}
                  onChange={(e) =>
                    updateAddress(index, "street", e.target.value)
                  }
                  error={!!errors[`street-${index}`]}
                  helperText={errors[`street-${index}`]}
                />
              </Grid>

              <Grid item xs={12} md={5}>
                <TextField
                  label="Ciudad"
                  fullWidth
                  value={addr.city}
                  onChange={(e) =>
                    updateAddress(index, "city", e.target.value)
                  }
                  error={!!errors[`city-${index}`]}
                  helperText={errors[`city-${index}`]}
                />
              </Grid>

              <Grid item xs={12} md={2} textAlign="right">
                <IconButton
                  color="error"
                  onClick={() => removeAddress(index)}
                >
                  <DeleteIcon />
                </IconButton>
              </Grid>
            </Grid>
          </Paper>
        ))}
      </Stack>
    </Box>

    {/* BOTÓN */}
    <Box mt={5}>
      <Button
        variant="contained"
        size="large"
        fullWidth
        onClick={handleSubmit}
        sx={{ borderRadius: 2, marginTop: 2 }}
      >
        Guardar Cliente
      </Button>
    </Box>
  </Paper>

  {/* SNACKBAR */}
  <Snackbar
    open={openSnack}
    autoHideDuration={3000}
    onClose={() => setOpenSnack(false)}
    anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
  >
    <Alert severity="success" variant="filled">
      Cliente guardado correctamente
    </Alert>
  </Snackbar>
</Box>
  );
}