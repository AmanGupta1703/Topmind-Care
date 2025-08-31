import {
  CompareTable,
  Feature,
  Header,
  HeroSection,
  Pricing,
  ProgramSection,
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
    </>
  );
}

export default AppLayout;
