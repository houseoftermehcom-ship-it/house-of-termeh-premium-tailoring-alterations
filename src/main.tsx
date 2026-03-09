import '@/lib/errorReporter';
import { enableMapSet } from "immer";
enableMapSet();
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary';
import '@/index.css'
import { HomePage } from '@/pages/HomePage';
import { ServicesHubPage } from '@/pages/ServicesHubPage';
import { ServiceDetailsPage } from '@/pages/ServiceDetailsPage';
import { PriceListPage } from '@/pages/PriceListPage';
import { ContactPage } from '@/pages/ContactPage';
import { ServiceAreasPage } from '@/pages/ServiceAreasPage';
import { FAQPage } from '@/pages/FAQPage';
import { AppLayout } from '@/components/layout/AppLayout';
const queryClient = new QueryClient();
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout><HomePage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/services",
    element: <AppLayout><ServicesHubPage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/services/:slug",
    element: <AppLayout><ServiceDetailsPage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/price-list",
    element: <AppLayout><PriceListPage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/contact",
    element: <AppLayout><ContactPage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/service-areas",
    element: <AppLayout><ServiceAreasPage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/faq",
    element: <AppLayout><FAQPage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  }
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <ErrorBoundary>
          <RouterProvider router={router} />
        </ErrorBoundary>
      </QueryClientProvider>
    </HelmetProvider>
  </StrictMode>,
)