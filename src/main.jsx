
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";

import App from "./App";
import nutriStore from "./redux/store";

import "./index.css";
import "./App.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Provider store={nutriStore}>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </Provider>
    </StrictMode>
);

