import Navbar from "@/components/Navbar";
import PujaBookingModal from "@/components/PujaBookingModal";
import VedicFooter from "@/components/VedicFooter";
import { PageHero } from "@/components/page";

export default function PujaBookingPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#FFF6E8]">
        <PageHero title="Puja Enquiry" breadcrumbs={[
          { label: "Home", href: "/" }, { label: "Pujas", href: "/all-pujas" }, { label: "Puja Enquiry" },
        ]} />
        <PujaBookingModal />
      </main>
      <VedicFooter />
    </>
  );
}
