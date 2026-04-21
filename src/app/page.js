import Navbar from '@/components/Navbar';
import HeroSlider from '@/components/HeroSlider';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSlider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
