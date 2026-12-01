import {configure} from "@gravity-ui/uikit";
import "@gravity-ui/uikit/styles/styles.css";
import "@/shared/styles/application-theme/application-theme.css";
import {createRoot} from "react-dom/client";

import {ApplicationProviders} from "@/app/providers/application-providers/application-providers";
import "@/shared/styles/application/application.css";

configure({lang: "ru"});

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root was not found");
}

createRoot(rootElement).render(<ApplicationProviders />);
