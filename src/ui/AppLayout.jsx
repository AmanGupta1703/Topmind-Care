import {
  CompareTable,
  Feature,
  Header,
  HeroSection,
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
    </>
  );
}

export default AppLayout;
