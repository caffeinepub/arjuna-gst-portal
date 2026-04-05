import Breadcrumb from "./Breadcrumb";
import DisclaimerBanner from "./DisclaimerBanner";
import DisclaimerModal from "./DisclaimerModal";
import Footer from "./Footer";
import Header from "./Header";
import MegaMenu from "./MegaMenu";
import UtilityBar from "./UtilityBar";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#EEF2F5" }}
    >
      <UtilityBar />
      <Header />
      <MegaMenu />
      <Breadcrumb />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <DisclaimerBanner />
      <DisclaimerModal />
    </div>
  );
}
