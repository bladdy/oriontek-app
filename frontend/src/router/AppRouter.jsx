import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ClientsPage from "../pages/ClientsPage";
import ClientFormPage from "../pages/ClientFormPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ClientsPage />} />
        <Route path="/create" element={<ClientFormPage />} />
        <Route path="/edit/:id" element={<ClientFormPage />} />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}