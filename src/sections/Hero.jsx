import MotionSection from '../components/ui/MotionSection.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import heroBackground from '../assets/images/hero-background.svg';

export default function Hero() {
  return (
    <section className="relative isolate min-h-[500px] overflow-hidden bg-white px-5 pt-36 text-white sm:min-h-[560px] sm:px-8 sm:pt-44 lg:aspect-[1200/642] lg:min-h-0 lg:pt-[194px]">
      <img
        src={heroBackground}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center lg:object-fill"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width="4320"
        height="2112"
      />
      <MotionSection className="relative z-10 mx-auto max-w-5xl text-center">
        <Reveal
          as="h1"
          className="font-poppins text-[34px] font-semibold leading-[44px] tracking-normal sm:text-[43px] sm:leading-[55px] lg:text-[53px] lg:leading-[68px]"
        >
          RemoteRecruit&rsquo;s Difference
        </Reveal>
        <p className="mx-auto mt-5 max-w-[820px] font-poppins text-base font-medium leading-[26px] tracking-normal text-white sm:text-[18px] sm:leading-[29px] lg:text-xl lg:leading-8">
          RemoteRecruit is connecting the world with an easy-to-use platform that lets full-time,
          part-time, and freelance workers showcase their talents to businesses that need them. With
          no paywalls, no fees, and no barriers, there&rsquo;s nothing but you, your talents, and
          the next step in your career.
        </p>
      </MotionSection>
    </section>
  );
}
