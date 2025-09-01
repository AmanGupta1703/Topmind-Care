import {
  CompareTable,
  Feature,
  Header,
  HeroSection,
  Pricing,
  ProgramSection,
  ResourceCenter,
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
    </>
  );
}

export default AppLayout;
