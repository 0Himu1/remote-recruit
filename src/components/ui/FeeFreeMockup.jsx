import paypalLogo from '../../assets/images/paypal_logo.png';
import remoteRecruitMark from '../../assets/images/remote-recruit-small-logo.svg';
import ResponsiveCanvas from './ResponsiveCanvas.jsx';

const membershipFeatures = [
  'Up to 25 active job posts',
  'Premium Placement & Visibility',
  'Messaging anyone, unlimited',
  'Unlimited invites',
  'View all applicants',
  'Unlimited invites to jobseekers',
];

function IncludedFeature({ children }) {
  return (
    <li className="flex min-h-10 items-center gap-3 text-[14px] font-medium leading-6 text-[rgba(50,52,69,0.9)]">
      <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#1E3E85]">
        <span className="text-[10px] font-semibold leading-none text-white" aria-hidden="true">
          &#10003;
        </span>
      </span>
      <span>{children}</span>
    </li>
  );
}

export default function FeeFreeMockup() {
  return (
    <ResponsiveCanvas
      width={451}
      height={503}
      className="font-poppins"
      label="RemoteRecruit premium membership features and upcoming PayPal payment"
    >
      <span className="absolute left-[29px] top-0 h-[22px] w-[22px] rounded-full bg-gradient-to-br from-[#52B4DA] to-[#1E3E85] shadow-[0_3px_6px_rgba(30,62,133,0.16)]" />

      <div className="absolute left-[67px] top-[3px] h-[500px] w-[355px] rounded-[34px] border border-[#F6F4FF] bg-white shadow-[14px_41px_100px_rgba(49,89,211,0.12)]">
        <div className="px-[34px] pt-[42px]">
          <p className="text-[12px] font-semibold leading-[18px] tracking-[1px] text-[#808191]">
            Your Membership Tier
          </p>
          <p className="mt-[7px] bg-gradient-to-r from-[#52B4DA] to-[#1E3E85] bg-clip-text text-[20px] font-semibold leading-[30px] tracking-[1.11px] text-transparent">
            Premium
          </p>
          <p className="mt-[22px] text-[10px] font-semibold leading-[18px] tracking-[1px] text-[rgba(17,20,45,0.51)]">
            FEATURES
          </p>

          <ul className="mt-[13px]">
            {membershipFeatures.map((feature) => (
              <IncludedFeature key={feature}>{feature}</IncludedFeature>
            ))}
          </ul>
        </div>
      </div>

      <div className="absolute left-[360px] top-[109px] z-20 grid h-[91px] w-[91px] place-items-center rounded-full border border-[#164483] bg-gradient-to-br from-[#52B4DA] to-[#1E3E85] shadow-[14px_41px_50px_rgba(49,89,211,0.07)]">
        <img
          src={remoteRecruitMark}
          alt=""
          className="h-auto w-[55px]"
          loading="lazy"
          decoding="async"
          width="144"
          height="120"
        />
      </div>

      <div className="absolute left-0 top-[402px] z-30 flex h-[73px] w-[352px] items-center rounded-[37px] border border-[#F6F4FF] bg-white shadow-[14px_10px_30px_rgba(49,89,211,0.12)]">
        <span className="ml-[6px] grid h-[61px] w-[61px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[rgba(235,237,255,0.48)] to-[rgba(173,184,255,0.48)]">
          <img
            src={paypalLogo}
            alt="PayPal"
            className="h-7 w-auto"
            loading="lazy"
            decoding="async"
            width="48"
            height="56"
          />
        </span>
        <span className="ml-[14px]">
          <span className="block text-[12px] font-semibold leading-[21px] text-[#1E3E85]">
            Upcoming Payment In…
          </span>
          <span className="block text-[17px] font-medium leading-6 text-[#11142D]">
            14 Days - $79.99
          </span>
        </span>
      </div>
    </ResponsiveCanvas>
  );
}
