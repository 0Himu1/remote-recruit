import premiumCrystal from '../assets/images/premium-crystal-68.webp';
import activeIcon from '../assets/images/pricing-active.svg';
import inactiveIcon from '../assets/images/pricing-inactive.svg';
import premiumActiveIcon from '../assets/images/pricing-premium-active.svg';
import Button from '../components/ui/Button.jsx';
import MotionSection from '../components/ui/MotionSection.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Section from '../components/ui/Section.jsx';
import { pricingPlans } from '../data/pricing.js';

function PricingFeature({ included, label, premium }) {
  const icon = included ? (premium ? premiumActiveIcon : activeIcon) : inactiveIcon;

  return (
    <li className="flex min-h-6 items-start gap-3 text-[16px] font-medium leading-6">
      <img
        src={icon}
        alt=""
        className="mt-0.5 h-5 w-5 shrink-0"
        loading="lazy"
        decoding="async"
        width="20"
        height="20"
      />
      <span className={included ? 'text-[#323445]' : 'text-[#808191]'}>{label}</span>
    </li>
  );
}

function PricingCard({ plan }) {
  return (
    <article className="relative w-full max-w-[500px] rounded-[28px] bg-white p-6 shadow-[-15px_50px_150px_rgba(49,89,211,0.12)] lg:h-[343px] lg:p-0">
      <div className="flex h-[150px] w-full flex-col items-center justify-center rounded-2xl bg-[#ECF2FF] lg:absolute lg:left-8 lg:top-8 lg:h-[180px] lg:w-40">
        <p
          className={
            plan.premium
              ? 'bg-[linear-gradient(155.39deg,#52B4DA_5.63%,#1E3E85_106.16%)] bg-clip-text text-transparent'
              : 'text-[#52B4DA]'
          }
        >
          <span className="block text-center text-[32px] font-semibold leading-[45px]">
            {plan.price}
          </span>
          <span className="block text-center text-[20px] font-medium leading-[35px] text-[rgba(17,20,45,0.4)]">
            {plan.name}
          </span>
        </p>
      </div>

      {plan.premium && (
        <div className="absolute left-1/2 top-[10px] z-10 flex h-11 w-[146px] -translate-x-1/2 items-center rounded-[22px] bg-[#C2EEFF] shadow-[0_4px_4px_rgba(67,145,193,0.21)] lg:left-[39px] lg:translate-x-0">
          <span className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-white shadow-[0_4px_8px_rgba(49,89,211,0.16)]">
            <img
              src={premiumCrystal}
              alt=""
              className="h-[27px] w-auto"
              loading="lazy"
              decoding="async"
              width="68"
              height="108"
            />
          </span>
          <span className="ml-3 text-[16px] font-semibold leading-[15px] tracking-[0.4px] text-[#11142D]">
            Premium
          </span>
        </div>
      )}

      <ul className="mt-6 space-y-4 lg:absolute lg:left-[224px] lg:top-[34px] lg:mt-0 lg:w-64 lg:space-y-5">
        {plan.features.map((feature) => (
          <PricingFeature key={feature.label} premium={plan.premium} {...feature} />
        ))}
      </ul>

      <Button
        href="#pricing"
        variant={plan.premium ? 'primary' : 'secondary'}
        className={[
          'mt-6 h-[60px] w-full !rounded-3xl !p-0 text-[20px] font-semibold leading-[26px] lg:absolute lg:bottom-8 lg:left-8 lg:mt-0 lg:h-[72px] lg:w-[calc(100%-64px)]',
          plan.premium
            ? '!bg-[linear-gradient(100deg,#3A80B9_0%,#1E3E85_100%)] text-white shadow-[10px_0_50px_rgba(49,89,211,0.28)] hover:opacity-95'
            : '!border-2 !border-[#52B4DA] !bg-transparent text-[#1E3E85] hover:!bg-[#F4FBFE]',
        ].join(' ')}
      >
        Get Started
      </Button>
    </article>
  );
}

export default function Pricing() {
  return (
    <Section
      id="pricing"
      className="relative z-10 bg-transparent !pb-20 !pt-32 lg:!pb-0 lg:!pt-[213px]"
    >
      <MotionSection className="mx-auto max-w-[1040px] font-poppins">
        <Reveal
          as="h2"
          className="text-center text-[32px] font-semibold leading-[42px] tracking-normal text-[#11142D] sm:text-[36px] sm:leading-[47px] lg:text-[40px] lg:leading-[52px]"
        >
          Help Is One Click Away
        </Reveal>
        <div className="mt-[50px] grid justify-items-center gap-10 xl:grid-cols-2">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>
      </MotionSection>
    </Section>
  );
}
