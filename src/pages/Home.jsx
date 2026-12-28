import Hero from '../components/hero/Hero.jsx';
import Marquee from '../components/marquee/Marquee.jsx';
import FeaturedWorks from '../components/works/FeaturedWorks.jsx';
import CreativeCategories from '../components/categories/CreativeCategories.jsx';
import About from '../components/about/About.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import Footer from '../components/footer/Footer.jsx';

export default function Home() {
  return (
    <main className="page page-home">
      <Hero />
      <Marquee />
      <FeaturedWorks />
      <CreativeCategories />
      <About />
      <ContactForm />
      <Footer />
    </main>
  );
}