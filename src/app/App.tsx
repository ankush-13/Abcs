import { RouterProvider } from "react-router";
import { router } from "./routes.js";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import { CasesProvider } from "./context/CasesContext.jsx";

export default function App() {
  return (
    <LanguageProvider>
      <CasesProvider>
        <RouterProvider router={router} />
      </CasesProvider>
    </LanguageProvider>
  );
}