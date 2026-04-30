import { apiFetch } from "../../../services/api";

export const getClients = (h) => apiFetch("/clients", {}, h);

export const createClient = (data, h) =>
  apiFetch("/clients", {
    method: "POST",
    body: JSON.stringify(data),
  }, h);

export const updateClient = (id, data, h) =>
  apiFetch(`/clients/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  }, h);

export const deleteClient = (id, h) =>
  apiFetch(`/clients/${id}`, {
    method: "DELETE",
  }, h);