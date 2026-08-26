import { RouterProvider } from "react-router-dom";
import router from "./router";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/query-client";
import { TOASTER_DEFAULT_OPTIONS } from "./shared/components/toaster";
import { Toaster } from "react-hot-toast";

/**
 * The main application component.
 */
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster position="bottom-right" toastOptions={TOASTER_DEFAULT_OPTIONS} />
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

export default App;
