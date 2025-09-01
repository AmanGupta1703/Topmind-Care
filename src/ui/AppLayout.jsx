import {
  CompareTable,
  FAQ,
  Feature,
  Footer,
  Header,
  HeroSection,
  Pricing,
  ProgramSection,
  ResourceCenter,
  Testimonial,
  WhyMinderyKidsSection,
} from './';

function AppLayout() {
  return (
    <>
      <Header />
      <HeroSection />
      <WhyMinderyKidsSection />
      <ProgramSection />
      <Feature />
      <CompareTable />
      <Pricing />
      <ResourceCenter />
      <Testimonial />
      <FAQ />
      <Footer />
    </>
  );
}

export default AppLayout;
