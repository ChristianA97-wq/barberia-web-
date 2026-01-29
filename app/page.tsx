import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Steps from "@/components/Steps";
import DashboardFeatures from "@/components/DashboardFeatures";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Steps />
      <DashboardFeatures />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
