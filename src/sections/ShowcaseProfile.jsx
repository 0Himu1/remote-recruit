import { lazy, Suspense } from 'react';

import DeferredRender from '../components/ui/DeferredRender.jsx';
import FloatingMockup from '../components/ui/FloatingMockup.jsx';
import MotionSection from '../components/ui/MotionSection.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Section from '../components/ui/Section.jsx';

const ProfileShowcaseMockup = lazy(() => import('../components/ui/ProfileShowcaseMockup.jsx'));

export default function ShowcaseProfile() {
  return (
    <Section className="overflow-hidden bg-white !py-20 lg:!py-0">
      <MotionSection className="mx-auto grid max-w-[1149px] items-start gap-12 xl:min-h-[651px] xl:grid-cols-[500px_554px] xl:gap-[95px]">
        <div className="font-poppins xl:pt-[156px]">
          <span className="inline-flex h-9 items-center rounded-[18px] bg-[#C2EEFF] px-5 text-[12px] font-semibold leading-[15px] text-[rgba(17,20,45,0.8)]">
            Custom Profile
          </span>
          <Reveal
            as="h2"
            className="mt-[36px] text-[32px] font-medium leading-[42px] tracking-normal text-[#11142D] sm:text-[36px] sm:leading-[47px] lg:text-[40px] lg:leading-[52px]"
          >
            Showcase Your Talents
          </Reveal>
          <p className="mt-[32px] max-w-[500px] text-[16px] font-normal leading-[29px] tracking-normal text-[rgba(17,20,45,0.64)] sm:text-[17px] sm:leading-8 lg:text-[19px] lg:leading-[35px]">
            Personalize your profile with everything that makes you unique. Add an introductory
            video and other media for a personal touch that stands out to employers and candidates.
          </p>
        </div>

        <div className="xl:ml-[21px] xl:w-[451px] xl:pt-[56px]">
          <FloatingMockup delay={0.08}>
            <DeferredRender aspectRatio="451 / 454" className="mx-auto w-full max-w-[451px]">
              <Suspense fallback={null}>
                <ProfileShowcaseMockup />
              </Suspense>
            </DeferredRender>
          </FloatingMockup>
        </div>
      </MotionSection>
    </Section>
  );
}
