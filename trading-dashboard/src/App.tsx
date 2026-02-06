import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import DashboardPage from "./pages/DashboardPage";
import PerformancePage from "./pages/PerformancePage";
import ExecutionPage from "./pages/ExecutionPage";
import JournalPage from "./pages/JournalPage";
import SettingsPage from "./pages/SettingsPage";
import { ThemeProvider } from "./contexts/ThemeContext";
import { BrandProvider } from "./contexts/BrandContext";
import { FilterProvider } from "./contexts/FilterContext";

const App: React.FC = () => {
  console.log('App rendering');
  return (
    <Router>
      <ThemeProvider>
        <BrandProvider>
          <FilterProvider>
            <div className="flex min-h-screen bg-background text-foreground transition-colors duration-300">
              <Sidebar />
              <div className="flex-1 flex flex-col min-h-screen border-l border-border/10">
                <Header />
                <main className="flex-1 p-8 max-w-[1600px] mx-auto w-full">
                  <Routes>
                    <Route path="/" element={<DashboardPage />} />
                    <Route path="/performance" element={<PerformancePage />} />
                    <Route path="/execution" element={<ExecutionPage />} />
                    <Route path="/journal" element={<JournalPage />} />
                    <Route path="/settings" element={<SettingsPage />} />
                  </Routes>
                </main>
              </div>
            </div>
          </FilterProvider>
        </BrandProvider>
      </ThemeProvider>
    </Router>
  );
};

export default App;
