"use client";
import { PropsWithChildren } from "react";
import { NuqsAdapter } from "nuqs/adapters/next/app";

import { Toaster } from "sonner";
import { Theme } from "@radix-ui/themes";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      retryDelay: 1000,
    },
  },
});
export default function Providers({ children }: PropsWithChildren) {
  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <NuqsAdapter>
          <Theme>{children}</Theme>
        </NuqsAdapter>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
      <Toaster />
    </div>
  );
}
