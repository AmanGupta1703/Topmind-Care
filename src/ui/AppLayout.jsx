import { useShowForm } from '../hooks/useShowForm';
import {
  CompareTable,
  FAQ,
  Feature,
  Footer,
  Form,
  Header,
  HeroSection,
  Pricing,
  ProgramSection,
  ResourceCenter,
  Testimonial,
  WhyMinderyKidsSection,
} from './';

function AppLayout() {
  const { showForm } = useShowForm();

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
      {showForm && <Form />}
    </>
  );
}

export default AppLayout;
