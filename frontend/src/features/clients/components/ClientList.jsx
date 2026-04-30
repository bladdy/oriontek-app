import {
  Card,
  CardContent,
  Typography,
  Box,
  Stack,
  Button,
  Divider,
} from "@mui/material";

export default function ClientList({ clients, onDelete, onEdit }) {
  if (!clients.length) return <p>No hay clientes</p>;

  return (
    <>
      {clients.map((c) => (
        <Card key={c.id} sx={{ mb: 2, borderRadius: 3, boxShadow: 3 }}>
  <CardContent>
    {/* Header */}
    <Box mb={1}>
      <Typography variant="h6" fontWeight="bold">
        {c.name}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {c.email}
      </Typography>
    </Box>

    <Divider sx={{ my: 1 }} />

    {/* Addresses */}
    <Box>
      <Typography variant="subtitle2" gutterBottom>
        Direccioness
      </Typography>

      {c.addresses?.length ? (
        <Stack spacing={0.5}>
          {c.addresses.map((a, i) => (
            <Typography key={i} variant="body2">
              📍 {a.street}, {a.city}
            </Typography>
          ))}
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary">
          Sin direcciones
        </Typography>
      )}
    </Box>

    {/* Actions */}
    <Stack direction="row" spacing={1} mt={2}>
      <Button
        variant="contained"
        size="small"
        onClick={() => onEdit(c)}
      >
        Editar
      </Button>

      <Button
        variant="outlined"
        color="error"
        size="small"
        onClick={() => onDelete(c.id)}
      >
        Eliminar
      </Button>
    </Stack>
  </CardContent>
</Card>
      ))}
    </>
  );
}