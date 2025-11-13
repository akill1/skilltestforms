import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

import Header from "./components/HeaderComponents/Header";
import SideBarContainer from "./containers/SideBar-container/SideBarContainer";
import NewEmployeeOnboarding from "./containers/EmployeeOnBoarding-container/EmployeeOnBoardingContainer";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="whole_container">
          {/* Header */}
          <Header />

          {/* Sidebar */}
          <aside>
            <SideBarContainer />
          </aside>

          {/* Main Content Area */}
          <main className="main_content">
            <Routes>
              
             <Route path="/scopes/employee/*" element={<NewEmployeeOnboarding />} />

              <Route path="/" element={<Navigate to="/scopes/employee" replace />} />

              <Route
                path="*"
                element={<div style={{ padding: "40px" }}>404 - Page Not Found</div>}
              />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
