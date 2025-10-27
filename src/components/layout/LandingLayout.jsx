import Header from "../shared/Header";
import Footer from "../shared/Footer";

export default function LandingLayout({ children, onLoginClick }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header onLoginClick={onLoginClick} />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
