import { ThemeProvider } from "./ThemeProvider";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "../../shared/hooks/useAuth";

export function AppProviders({ children }) {
  return <ThemeProvider>{children}<Toaster position="top-right" /></ThemeProvider>;
}
