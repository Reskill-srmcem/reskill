import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { router } from "./router";
const qc = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: 1 } } });
export default function App() {
  return <QueryClientProvider client={qc}><MotionConfig reducedMotion="user"><RouterProvider router={router} /></MotionConfig></QueryClientProvider>;
}
