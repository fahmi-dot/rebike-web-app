// src/components/layout/LandingLayout.jsx

import Header from "../shared/Header";
import Footer from "../shared/Footer";

// Terima onLoginClick dan teruskan ke Header
export default function LandingLayout({ children, onLoginClick }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header onLoginClick={onLoginClick} />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
