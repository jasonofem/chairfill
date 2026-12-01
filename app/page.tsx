import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import EnquiryLoss from "@/components/EnquiryLoss";
import HowItWorks from "@/components/HowItWorks";
import Demo from "@/components/Demo";
import Calculator from "@/components/Calculator";
import Pricing from "@/components/Pricing";
import Trust from "@/components/Trust";
import Faq from "@/components/Faq";
import PilotForm from "@/components/PilotForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <EnquiryLoss />
        <HowItWorks />
        <Demo />
        <Calculator />
        <Pricing />
        <Trust />
        <Faq />
        <PilotForm />
      </main>
      <Footer />
      <div className="sticky-cta" aria-label="Quick actions">
        <a className="btn btn-primary" href="#pilot">Free 7-day pilot</a>
        <a className="btn btn-secondary" href="#demo">Live demo</a>
      </div>
    </>
  );
}
