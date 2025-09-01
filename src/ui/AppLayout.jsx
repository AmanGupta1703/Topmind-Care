import {
  CompareTable,
  FAQ,
  Feature,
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
    </>
  );
}

export default AppLayout;
