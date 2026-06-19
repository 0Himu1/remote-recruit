import { lazy, Suspense } from 'react';

import DeferredRender from '../components/ui/DeferredRender.jsx';
import FloatingMockup from '../components/ui/FloatingMockup.jsx';
import MotionSection from '../components/ui/MotionSection.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Section from '../components/ui/Section.jsx';

const FeeFreeMockup = lazy(() => import('../components/ui/FeeFreeMockup.jsx'));

export default function FeeFree() {
  return (
    <Section className="bg-white !py-20 lg:!py-10">
      <MotionSection className="mx-auto grid max-w-[1067px] items-start gap-14 xl:grid-cols-[451px_500px] xl:gap-[116px]">
        <FloatingMockup delay={0.08}>
          <DeferredRender aspectRatio="451 / 503" className="mx-auto w-full max-w-[451px]">
            <Suspense fallback={null}>
              <FeeFreeMockup />
            </Suspense>
          </DeferredRender>
        </FloatingMockup>

        <div className="font-poppins xl:pt-[103px]">
          <span className="inline-flex h-9 items-center rounded-[18px] bg-[#C2EEFF] px-5 text-[12px] font-semibold leading-[15px] text-[rgba(17,20,45,0.8)]">
            Actually Fee Free
          </span>
          <Reveal
            as="h2"
            className="mt-[22px] text-[32px] font-medium leading-[42px] tracking-normal text-[#11142D] sm:text-[36px] sm:leading-[47px] lg:text-[40px] lg:leading-[52px]"
          >
            Fee-Free Forever
          </Reveal>
          <p className="mt-[22px] max-w-[500px] text-[16px] font-normal leading-[29px] tracking-normal text-[rgba(17,20,45,0.64)] sm:text-[17px] sm:leading-8 lg:text-[19px] lg:leading-[35px]">
            We don’t charge you fees and we don’t put up paywalls. We’re the bridge that connects
            job opportunities with the best candidates, with no middleman involved.
          </p>
        </div>
      </MotionSection>
    </Section>
  );
}
