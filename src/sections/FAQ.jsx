import { useState } from 'react';

import Button from '../components/ui/Button.jsx';
import MotionSection from '../components/ui/MotionSection.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Section from '../components/ui/Section.jsx';
import { additionalFaqs, faqs } from '../data/faq.js';

export default function FAQ() {
  const [showMore, setShowMore] = useState(false);

  return (
    <Section id="faq" className="bg-white !py-20 lg:!pb-0 lg:!pt-[148px]">
      <MotionSection className="relative mx-auto max-w-[1040px] font-poppins">
        <Reveal
          as="h2"
          className="text-[32px] font-medium leading-[42px] tracking-normal text-[#11142D] sm:text-[36px] sm:leading-[47px] lg:text-[40px] lg:leading-[52px]"
        >
          Common Questions
        </Reveal>

        <div className="mt-14 space-y-10 lg:relative lg:mt-[60px] lg:h-[398px] lg:space-y-0">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className={`overflow-hidden lg:absolute lg:left-0 lg:w-full ${faq.desktopClassName}`}
            >
              <h3 className="text-[17px] font-medium leading-[30px] tracking-normal text-[#11142D] sm:text-[18px] sm:leading-8 lg:text-[19px] lg:leading-[35px]">
                {faq.question}
              </h3>
              <p className="mt-3 text-[16px] font-normal leading-[29px] tracking-normal text-[#6D6E7A] sm:text-[17px] sm:leading-8 lg:mt-3 lg:text-[19px] lg:leading-[35px]">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>

        <div
          id="additional-faqs"
          hidden={!showMore}
          className={showMore ? 'mt-10 grid gap-10 border-t border-[#DCE6F5] pt-10' : 'hidden'}
        >
          {showMore &&
            additionalFaqs.map((faq) => (
              <article key={faq.question}>
                <h3 className="text-[17px] font-medium leading-[30px] text-[#11142D] sm:text-[18px] sm:leading-8 lg:text-[19px] lg:leading-[35px]">
                  {faq.question}
                </h3>
                <p className="mt-3 text-[16px] font-normal leading-[29px] text-[#6D6E7A] sm:text-[17px] sm:leading-8 lg:text-[19px] lg:leading-[35px]">
                  {faq.answer}
                </p>
              </article>
            ))}
        </div>

        <Button
          onClick={() => setShowMore((current) => !current)}
          aria-controls="additional-faqs"
          aria-expanded={showMore}
          variant="secondary"
          className="mt-[60px] h-[67px] w-[185px] !rounded-2xl !border-2 !border-[rgba(83,180,218,0.7)] !p-0 text-[16px] font-semibold leading-[21px] text-[#1E3E85] hover:!bg-[#F4FBFE]"
        >
          {showMore ? 'Fewer Questions' : 'More Questions'}
        </Button>
      </MotionSection>
    </Section>
  );
}
