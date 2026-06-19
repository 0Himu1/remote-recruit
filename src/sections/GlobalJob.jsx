import { lazy, Suspense } from 'react';

import DeferredRender from '../components/ui/DeferredRender.jsx';
import MotionSection from '../components/ui/MotionSection.jsx';
import FloatingMockup from '../components/ui/FloatingMockup.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Section from '../components/ui/Section.jsx';

const GlobalJobBoard = lazy(() => import('../components/ui/GlobalJobBoard.jsx'));

export default function GlobalJob() {
  return (
    <Section id="features" className="bg-white !py-20 lg:!py-10">
      <MotionSection className="mx-auto grid max-w-[1064px] items-center gap-14 lg:grid-cols-[minmax(0,460px)_minmax(0,554px)] lg:gap-[50px]">
        <div className="font-poppins">
          <span className="inline-flex rounded-full bg-[#C2EEFF] px-5 py-2.5 text-sm font-medium leading-5 text-[#11142D]">
            Global Reach
          </span>
          <Reveal
            as="h2"
            className="mt-8 text-[32px] font-medium leading-[42px] tracking-normal text-[#11142D] sm:text-[36px] sm:leading-[47px] lg:text-[40px] lg:leading-[52px]"
          >
            The First Fully Global Job Board, Anywhere, Ever
          </Reveal>
          <p className="mt-8 text-base font-normal leading-[29px] tracking-normal text-[#51546C] sm:text-[17px] sm:leading-8 lg:text-[19px] lg:leading-[35px]">
            RemoteRecruit connects candidates with opportunities around the world. With
            today&rsquo;s remote-first workforce, you need to be able to find the best jobs and the
            best people for them, wherever they may be.
          </p>
        </div>
        <FloatingMockup delay={0.08}>
          <DeferredRender aspectRatio="554 / 560" className="mx-auto w-full max-w-[554px]">
            <Suspense fallback={null}>
              <GlobalJobBoard />
            </Suspense>
          </DeferredRender>
        </FloatingMockup>
      </MotionSection>
    </Section>
  );
}
