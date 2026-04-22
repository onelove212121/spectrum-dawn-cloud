import { Suspense, lazy } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturesOverview from '../components/FeaturesOverview';
import HowItWorks from '../components/HowItWorks';
import CategoriesShowcase from '../components/CategoriesShowcase';
import TrustSafety from '../components/TrustSafety';
import Testimonials from '../components/Testimonials';
import DownloadCtasection from '../components/DownloadCtasection';
import Footer from '../components/Footer';

const SectionDivider = () => (
  <div className="w-full flex items-center justify-center px-6 py-1">
    <div className="h-px w-full max-w-[360px] bg-gradient-to-r from-transparent via-[#1866B3]/15 to-transparent rounded-full" />
  </div>
);

function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-[#dbeeff] via-[#f0f7ff] to-[#fff7db]">
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-[-80px] left-[-60px] w-[340px] h-[340px] rounded-full bg-[#1866B3]/8 blur-3xl" />
        <div className="absolute top-[40%] right-[-80px] w-[280px] h-[280px] rounded-full bg-[#FF5151]/7 blur-3xl" />
        <div className="absolute bottom-[10%] left-[-40px] w-[260px] h-[260px] rounded-full bg-[#FFD600]/10 blur-3xl" />
        <div className="absolute bottom-[-60px] right-[-30px] w-[240px] h-[240px] rounded-full bg-[#1866B3]/6 blur-3xl" />
      </div>

      <Header />

      <main
        id="main-content"
        className="relative z-10 flex flex-col items-center w-full pt-[68px] pb-20"
        aria-label="Main content"
      >
        <div className="w-full max-w-[400px] mx-auto flex flex-col">
          <section id="hero" aria-labelledby="hero-heading" className="w-full">
            <HeroSection />
          </section>

          <SectionDivider />

          <div className="w-full px-2 py-4">
            <FeaturesOverview />
          </div>

          <SectionDivider />

          <div className="w-full">
            <HowItWorks />
          </div>

          <SectionDivider />

          <div className="w-full px-2 py-4">
            <CategoriesShowcase />
          </div>

          <SectionDivider />

          <div className="w-full rounded-[20px] overflow-hidden my-4 mx-2" style={undefined}>
            <TrustSafety />
          </div>

          <SectionDivider />

          <div className="w-full py-2">
            <Testimonials />
          </div>

          <SectionDivider />

          <div id="download" className="w-full px-2 py-4">
            <DownloadCtasection />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
