
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import LandingPage from "./screens/LandingPage";
import SignInPage from "./screens/SignInPage";
import OrganizationsPage from "./screens/OrganizationsPage";
import SignUpPage from "./screens/SignUpPage";
import OrganizationRoute from "./screens/OrganizationRoute";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
          <Route path="/organizations" element={<OrganizationsPage />} />
          <Route path="/organizations/:orgId" element={<OrganizationRoute />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
