import Banner from "../components/Banner";
import FeaturedSection from "../components/FeaturedSection";
import Hero from "../components/Hero";

const Home = () => {
  return (
    <main className="mx-auto grid max-w-[75rem] gap-8 px-4 pt-4 sm:gap-10 sm:px-6">
      <Hero />
      <FeaturedSection />
      <Banner />
    </main>
  );
};

export default Home;
