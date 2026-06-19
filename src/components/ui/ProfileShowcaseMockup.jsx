import profileAvatar from '../../assets/images/image-106.webp';
import profileDashboardLarge from '../../assets/images/profile-dashboard-630.webp';
import profileDashboardSmall from '../../assets/images/profile-dashboard-315.webp';

const skillTags = [
  { label: 'Python Dev', className: 'left-[87px] top-[344px] w-[93px]' },
  { label: 'Javascript', className: 'left-[196px] top-[344px] w-[88px]' },
  { label: 'Front End', className: 'left-[300px] top-[344px] w-[81px]' },
  { label: 'Back End', className: 'left-[87px] top-[392px] w-[79px]' },
  { label: 'IOS Development', className: 'left-[182px] top-[392px] w-[129px]' },
];

function SkillTag({ label, className }) {
  return (
    <span
      className={`absolute flex h-8 items-center justify-center rounded-lg bg-[linear-gradient(159.46deg,rgba(87,153,235,0.1)_5.63%,rgba(159,116,251,0.1)_106.18%)] px-3 ${className}`}
    >
      <span className="bg-[linear-gradient(168.93deg,#336DA6_6.87%,#1E3E85_106.04%)] bg-clip-text text-[12px] font-medium leading-[21px] text-transparent">
        {label}
      </span>
    </span>
  );
}

export default function ProfileShowcaseMockup() {
  return (
    <div
      className="relative mx-auto aspect-[451/454] w-full max-w-[451px] font-poppins"
      role="img"
      aria-label="RemoteRecruit custom profile with introduction video, client feedback, and skill tags"
    >
      <div className="absolute left-1/2 top-0 h-[454px] w-[451px] origin-top -translate-x-1/2 max-sm:scale-[0.62] min-[360px]:max-sm:scale-[0.74] min-[480px]:max-sm:scale-[0.95] min-[500px]:max-sm:scale-100">
        <span className="absolute left-[29px] top-0 h-[22px] w-[22px] rounded-full bg-gradient-to-br from-[#52B4DA] to-[#1E3E85] shadow-[0_3px_6px_rgba(30,62,133,0.16)]" />

        <div className="absolute left-[67px] top-[3px] h-[451px] w-[355px] rounded-[34px] border border-[#F6F4FF] bg-white shadow-[14px_41px_100px_rgba(49,89,211,0.12)]">
          <div className="absolute left-5 top-5 h-[176px] w-[315px] overflow-hidden rounded-2xl">
            <img
              src={profileDashboardSmall}
              srcSet={`${profileDashboardSmall} 315w, ${profileDashboardLarge} 630w`}
              sizes="315px"
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              width="630"
              height="630"
            />
          </div>

          <span className="absolute left-[149px] top-[80px] grid h-[57px] w-[57px] place-items-center rounded-full bg-[rgba(194,238,255,0.9)] shadow-[0_8px_20px_rgba(30,62,133,0.12)]">
            <span className="ml-1 h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-[#1E3E85]" />
          </span>

          {skillTags.map((tag) => (
            <SkillTag key={tag.label} {...tag} />
          ))}

          <span className="absolute left-[327px] top-[392px] flex h-8 w-[42px] items-center justify-center rounded-2xl bg-[linear-gradient(140.32deg,rgba(87,153,235,0.1)_5.63%,rgba(159,116,251,0.1)_106.18%)]">
            <span className="bg-[linear-gradient(130.25deg,#336DA6_6.87%,#1E3E85_106.04%)] bg-clip-text text-[12px] font-medium leading-[21px] text-transparent">
              +12
            </span>
          </span>
        </div>

        <div className="absolute left-0 top-[235px] z-20 h-[73px] w-[352px] rounded-[37px] border border-[#F6F4FF] bg-white shadow-[14px_10px_30px_rgba(49,89,211,0.12)]">
          <span className="absolute left-[6px] top-[6px] grid h-[61px] w-[61px] place-items-center rounded-full bg-gradient-to-br from-[#FFED43] to-[#F29939] shadow-[14px_10px_30px_rgba(49,89,211,0.12)]">
            <img
              src={profileAvatar}
              alt=""
              className="h-[53px] w-[53px] rounded-full"
              loading="lazy"
              decoding="async"
              width="106"
              height="106"
            />
          </span>
          <span className="absolute left-[79px] top-[11px] text-[12px] font-semibold leading-[21px] text-[#1E3E85]">
            Past Client Feedback
          </span>
          <span className="absolute left-[78px] top-[31px] text-[17px] font-medium leading-6 text-[#11142D]">
            Best Developer Ever!
          </span>
        </div>

        <div className="absolute left-[360px] top-[153px] z-30 grid h-[91px] w-[91px] place-items-center rounded-full bg-gradient-to-br from-[#52B4DA] to-[#1E3E85] shadow-[14px_41px_50px_rgba(49,89,211,0.07)]">
          <img
            src={profileAvatar}
            alt=""
            className="h-[75px] w-[75px] rounded-full"
            loading="lazy"
            decoding="async"
            width="106"
            height="106"
          />
        </div>
      </div>
    </div>
  );
}
