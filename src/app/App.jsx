import { RouterProvider } from "react-router";
import { router } from "./routes";
import { LanguageProvider } from "./context/LanguageContext";
import { CasesProvider } from "./context/CasesContext";

export default function App() {
  return (
    <LanguageProvider>
      <CasesProvider>
        <RouterProvider router={router} />
      </CasesProvider>
    </LanguageProvider>
  );
}
