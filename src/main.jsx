import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./redux/store.ts";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { routes } from "./routes/index.js";
import { ToastContainer } from "react-toastify"; 

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={routes} />
      <ToastContainer hideProgressBar={true} />
    </Provider>
  </StrictMode>
);