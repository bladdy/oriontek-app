import { useEffect, useState } from "react";
import { useApp } from "../../../context/AppContext";
import * as service from "../services/clientService";

export function useClients() {
  const [clients, setClients] = useState([]);
  const { showLoading, hideLoading, showError } = useApp();

  const handlers = { showLoading, hideLoading, showError };

  const loadClients = async () => {
    try {
      const data = await service.getClients(handlers);
      setClients(data);
    } catch {}
  };

  const addClient = async (client) => {
    await service.createClient(client, handlers);
    await loadClients();
  };

  const editClient = async (id, client) => {
    await service.updateClient(id, client, handlers);
    await loadClients();
  };

  const removeClient = async (id) => {
    if (!window.confirm("¿Eliminar cliente?")) return;
    await service.deleteClient(id, handlers);
    await loadClients();
  };

  useEffect(() => {
    loadClients();
  }, []);

  return { clients, addClient, editClient, removeClient };
}