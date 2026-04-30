import { Backdrop, CircularProgress } from "@mui/material";
import { useApp } from "../context/AppContext";

export default function GlobalLoader() {
  const { loading } = useApp();

  return (
    <Backdrop open={loading} style={{ zIndex: 9999 }}>
      <CircularProgress color="inherit" />
    </Backdrop>
  );
}