import { BrowserRouter, Route, Routes } from "react-router-dom";
import LandingPage from "./screens/LandingPage.tsx";
import SignInPage from "./screens/SignInPage.tsx";
import SignUpPage from "./screens/SignUpPage.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />
      </Routes>
    </BrowserRouter>
  );
}