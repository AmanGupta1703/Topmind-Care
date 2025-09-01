import {
  CompareTable,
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
    </>
  );
}

export default AppLayout;
