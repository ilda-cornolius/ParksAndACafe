import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppStateProvider } from "@/context/AppState";
import AppShell from "@/components/layout/AppShell";
import Drive from "./pages/Drive";
import Lists from "./pages/Lists";
import Explore from "./pages/Explore";
import Profile from "./pages/Profile";
import Widget from "./pages/Widget";
import NotFound from "./pages/NotFound";
import "@/styles/parksandcafe-driveview.css";
import "@/styles/parksandcafe-mylists.css";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AppStateProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
              <Route element={<AppShell />}>
                <Route path="/" element={<Drive />} />
                <Route path="/lists" element={<Lists />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/widget" element={<Widget />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AppStateProvider>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
