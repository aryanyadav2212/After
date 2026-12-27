import { BrowserRouter, Route, Routes } from "react-router-dom";
import LandingPage from "./screens/LandingPage";
import SignInPage from "./screens/SignInPage";
import OrganizationsPage from "./screens/OrganizationsPage";
import SignUpPage from "./screens/SignUpPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />
        <Route path="/organizations" element={<OrganizationsPage />} />
      </Routes>
    </BrowserRouter>
  );
}