import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { router } from "./router";

const qc = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: 1 } } });

/**
 * ThemeProvider is now inside Shell (which is inside the Router) so it can
 * read useLocation(). This keeps the route-based theme architecture working
 * without wrapping RouterProvider in a separate context that can't see the
 * router state.
 */
export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </QueryClientProvider>
  );
}
