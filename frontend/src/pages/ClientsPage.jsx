import { useClients } from "../features/clients/hooks/useClients";
import ClientList from "../features/clients/components/ClientList";
import { Button, CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function ClientsPage() {
  const { clients, loading, removeClient } = useClients();
  const navigate = useNavigate();

  if (loading) return <CircularProgress />;

  return (
    <div style={{ padding: 20 }}>
      <h2>Clientes</h2>

      <Button
        variant="contained"
        onClick={() => navigate("/create")}
        style={{ marginBottom: 20 }}
      >
        Crear Cliente
      </Button>

      <ClientList
        clients={clients}
        onDelete={removeClient}
        onEdit={(client) => navigate(`/edit/${client.id}`, { state: client })}
      />
    </div>
  );
}