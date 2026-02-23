import Hero from '../sections/Hero';
import AboutSection from '../sections/AboutSection';
import ProjectsSection from '../sections/ProjectsSection';
import ExpertiseSection from '../sections/ExpertiseSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import WhyChooseUs from '../sections/WhyChooseUs';
import NewsSection from '../sections/NewsSection';
import ContactCTA from '../sections/ContactCTA';

const Home = () => {
  return (
    <main>
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <ExpertiseSection />
      <TestimonialsSection />
      <WhyChooseUs />
      <NewsSection />
      <ContactCTA />
    </main>
  );
};

export default Home;
