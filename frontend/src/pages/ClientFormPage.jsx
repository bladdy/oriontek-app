import { useClients } from "../features/clients/hooks/useClients";
import ClientForm from "../features/clients/components/ClientForm";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

export default function ClientFormPage() {
  const { addClient, editClient } = useClients();
  const { showLoading, hideLoading, showError } = useApp();

  const navigate = useNavigate();
  const { id } = useParams();

  const [client, setClient] = useState(null);

  useEffect(() => {
    const loadClient = async () => {
      if (!id) return;

      try {
        showLoading();

        const res = await fetch(
          `${process.env.REACT_APP_API_URL}/clients/${id}`
        );

        if (!res.ok) throw new Error("Cliente no encontrado");

        const data = await res.json();
        setClient(data);
      } catch (error) {
        showError(error.message);
      } finally {
        hideLoading();
      }
    };

    loadClient();
  }, [id]);

  const handleSubmit = async (data) => {
    if (id) {
      await editClient(id, data);
    } else {
      await addClient(data);
    }

    navigate("/");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>{id ? "Editar Cliente" : "Nuevo Cliente"}</h2>

      {/* IMPORTANTE */}
      {(!id || client) && (
        <ClientForm onSubmit={handleSubmit} initialData={client} />
      )}
    </div>
  );
}