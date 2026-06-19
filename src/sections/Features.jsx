import signupDashboardLarge from '../assets/images/signup-find-work-1364.webp';
import signupDashboardSmall from '../assets/images/signup-find-work-682.webp';
import Button from '../components/ui/Button.jsx';
import FloatingMockup from '../components/ui/FloatingMockup.jsx';
import MotionSection from '../components/ui/MotionSection.jsx';
import Reveal from '../components/ui/Reveal.jsx';

export default function Features() {
  return (
    <section className="performance-section relative overflow-hidden bg-[linear-gradient(155.23deg,rgba(87,153,235,0.1)_5.63%,rgba(159,116,251,0.1)_106.18%)] px-5 py-20 font-poppins sm:px-8 lg:h-[610px] lg:px-0 lg:py-0">
      <MotionSection className="relative mx-auto h-full max-w-[1440px]">
        <span className="absolute -left-[85px] -top-[92px] hidden h-[321px] w-[321px] rounded-full bg-white/35 lg:block" />
        <span className="absolute -right-[108px] -top-[138px] hidden h-[380px] w-[380px] rounded-full bg-white/35 lg:block" />
        <span className="absolute bottom-[-182px] left-[297px] hidden h-[493px] w-[493px] rounded-full bg-white/25 lg:block" />
        <span className="absolute left-[263px] top-[31px] hidden h-[53px] w-[53px] rounded-full bg-gradient-to-br from-[#FFED43] to-[#F29939] lg:block" />
        <span className="absolute bottom-[49px] right-[291px] hidden h-[29px] w-[29px] rounded-full bg-gradient-to-br from-[#52B4DA] to-[#1E3E85] lg:block" />

        <FloatingMockup className="absolute -left-[228px] top-[101px] hidden h-[589px] w-[917px] rounded-[40px] bg-white shadow-[15px_44px_108px_rgba(49,89,211,0.12)] lg:block">
          <div className="absolute left-[18px] top-[13px] h-[560px] w-[886px] overflow-hidden rounded-[30px] bg-[#8E80FC]">
            <img
              src={signupDashboardSmall}
              srcSet={`${signupDashboardSmall} 682w, ${signupDashboardLarge} 1364w`}
              sizes="682px"
              alt="RemoteRecruit Find Work dashboard"
              className="absolute left-[205px] top-[-2px] h-[773px] w-[682px] max-w-none object-cover object-top"
              loading="lazy"
              decoding="async"
              width="1364"
              height="1547"
            />
          </div>
        </FloatingMockup>

        <div className="relative z-10 mx-auto w-full max-w-[390px] lg:absolute lg:left-1/2 lg:top-[141px] lg:ml-[42px]">
          <p className="text-[16px] font-semibold leading-[30px] tracking-[1px] text-[#1E3E85]">
            Are you ready?
          </p>
          <Reveal
            as="h2"
            className="mt-[10px] text-[36px] font-semibold leading-[47px] tracking-normal text-[#11142D] sm:text-[40px] sm:leading-[52px] lg:text-[44px] lg:leading-[57px]"
          >
            Help is only a few clicks away!
          </Reveal>
          <p className="mt-[17px] max-w-[331px] text-[17px] font-normal leading-[31px] tracking-normal text-[#767784] lg:text-[18px] lg:leading-[33px]">
            Click Below to get set up super quickly and find help now!
          </p>
          <Button
            href="#pricing"
            variant="secondary"
            className="mt-[27px] h-[61px] w-[180px] justify-start gap-[9px] !rounded-[31px] !border-0 !bg-[rgba(194,238,255,0.55)] !p-[6px] text-[16px] font-medium leading-6 text-[#1E3E85] hover:!bg-[rgba(194,238,255,0.75)]"
          >
            <span className="grid h-[49px] w-[49px] shrink-0 place-items-center rounded-full bg-[#52B4DA] text-white">
              <span className="text-2xl leading-none" aria-hidden="true">
                &#8594;
              </span>
            </span>
            Get Started
          </Button>
        </div>

        <FloatingMockup className="mx-auto mt-14 h-[300px] max-w-[620px] overflow-hidden rounded-[30px] border-[8px] border-white bg-white shadow-[15px_30px_70px_rgba(49,89,211,0.12)] lg:hidden">
          <img
            src={signupDashboardSmall}
            srcSet={`${signupDashboardSmall} 682w, ${signupDashboardLarge} 1364w`}
            sizes="(max-width: 767px) calc(100vw - 56px), 620px"
            alt="RemoteRecruit Find Work dashboard"
            className="h-auto w-full"
            loading="lazy"
            decoding="async"
            width="1364"
            height="1547"
          />
        </FloatingMockup>
      </MotionSection>
    </section>
  );
}
