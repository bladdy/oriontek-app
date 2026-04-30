import AppRouter from "./router/AppRouter";
import { AppProvider } from "./context/AppContext";
import GlobalLoader from "./components/GlobalLoader";
import ErrorSnackbar from "./components/ErrorSnackbar";

function App() {
  return (
    <AppProvider>
      <GlobalLoader />
      <ErrorSnackbar />
      <AppRouter />
    </AppProvider>
  );
}

export default App;