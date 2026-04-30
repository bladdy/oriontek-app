
const BASE_URL = process.env.REACT_APP_API_URL;

//No puede usar hook directamente aquí, así que pasa handlers
export const apiFetch = async (endpoint, options, handlers) => {
  const { showLoading, hideLoading, showError } = handlers;

  try {
    showLoading();

    const res = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
      },
      ...options,
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || "Error en la API");
    }

    return await res.json();
  } catch (error) {
    showError(error.message);
    throw error;
  } finally {
    hideLoading();
  }
};