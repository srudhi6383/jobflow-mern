import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { store } from "./app/store";

import ErrorBoundary from "./components/common/ErrorBoundary";

import App from "./App";

import "./index.css";

createRoot(
  document.getElementById("root")
).render(
  <StrictMode>
    <ErrorBoundary>
      <Provider store={store}>
        <BrowserRouter>
          <App />

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                borderRadius: "10px",
                fontSize: "14px",
              },
            }}
          />
        </BrowserRouter>
      </Provider>
    </ErrorBoundary>
  </StrictMode>
);