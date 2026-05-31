import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import FeaturesBanner from '../components/home/FeaturesBanner';
import ShopByCategory from '../components/home/ShopByCategory';
import FlashDeals from '../components/home/FlashDeals';
import MobileCategories from '../components/home/MobileCategories';

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <FeaturesBanner />
        <MobileCategories />
        <ShopByCategory />
        <FlashDeals />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
