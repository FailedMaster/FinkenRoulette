import { createRoot } from "react-dom/client";

{/* lokale Schriftarten einbinden.*/}
import "@fontsource/barlow-semi-condensed/400.css";
import "@fontsource/barlow-semi-condensed/700.css";
import "@fontsource/barlow-semi-condensed/400-italic.css";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(<App />);
