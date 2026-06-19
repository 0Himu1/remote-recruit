import FAQ from '../sections/FAQ.jsx';
import Features from '../sections/Features.jsx';
import FeeFree from '../sections/FeeFree.jsx';
import GlobalJob from '../sections/GlobalJob.jsx';
import Hero from '../sections/Hero.jsx';
import Pricing from '../sections/Pricing.jsx';
import ShowcaseProfile from '../sections/ShowcaseProfile.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <GlobalJob />
      <FeeFree />
      <ShowcaseProfile />
      <Features />
      <FAQ />
      <Pricing />
    </>
  );
}
