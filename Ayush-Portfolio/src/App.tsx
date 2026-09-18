import React, { useState } from "react";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { ThemeProvider } from "./context/ThemeContext";
import { Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/contact";
import Header from "./components/layout/Header";
import Navigation from "./components/layout/Navigation";
import CustomCursor from "./components/customCursor";
import LoadingScreen from "./components/LoadingScreen";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const queryClient = new QueryClient();

const App = () => {
  const [loadingDone, setLoadingDone] = useState(false);

  return (
    <div className="relative w-full min-h-screen text-white overflow-x-hidden">
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <TooltipProvider>
            <div className={`transition-opacity duration-500 ${loadingDone ? "opacity-100" : "opacity-0"}`}>
              <Toaster />
              <Sonner />
              <CustomCursor />
              <div className="fixed inset-x-0 top-4 z-40 px-4 md:px-6">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                  <Header />
                  <Navigation />
                </div>
              </div>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </div>
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>

      {/* Loader always on top */}
      {!loadingDone && <LoadingScreen onFinish={() => setLoadingDone(true)} />}
    </div>
  );
};


export default App;
