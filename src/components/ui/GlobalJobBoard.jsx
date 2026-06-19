import findWorkLarge from '../../assets/images/find-work-630.webp';
import findWorkSmall from '../../assets/images/find-work-315.webp';
import profileImage from '../../assets/images/image-106.webp';
import smallLogo from '../../assets/images/remote-recruit-small-logo.svg';

function CircleLogo() {
  return (
    <div className="absolute left-[72.55%] top-[35.7%] z-30 grid aspect-square w-[17.15%] place-items-center rounded-full border border-[#164483] bg-gradient-to-br from-[#52B4DA] to-[#1E3E85] shadow-[0_8px_18px_rgba(30,62,133,0.2)]">
      <img
        src={smallLogo}
        alt=""
        className="h-auto w-[51%]"
        loading="lazy"
        decoding="async"
        width="144"
        height="120"
      />
    </div>
  );
}

function ProfileCard({ className, name, role, secondary = false }) {
  return (
    <div
      className={[
        'absolute z-20 flex h-[13.4%] w-[65.5%] items-center rounded-full border border-[#F6F4FF] bg-white shadow-[14px_10px_30px_rgba(49,89,211,0.12)]',
        className,
      ].join(' ')}
    >
      <div className="ml-[2%] aspect-square h-[84%] shrink-0 rounded-full bg-gradient-to-br from-[#FFED43] to-[#F29939] p-[3px] shadow-sm">
        <img
          src={profileImage}
          alt=""
          className="h-full w-full rounded-full bg-white object-cover"
          width="106"
          height="106"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="ml-[3.6%] min-w-0 font-poppins">
        <p
          className={[
            'text-[9px] font-medium leading-[13px] sm:text-xs sm:leading-[17px]',
            secondary ? 'text-[#087B94]' : 'text-[#1E3E85]',
          ].join(' ')}
        >
          {role}
        </p>
        <p className="truncate text-[12px] font-medium leading-[17px] text-[#11142D] sm:text-[17px] sm:leading-6">
          {name}
        </p>
      </div>
    </div>
  );
}

export default function GlobalJobBoard() {
  return (
    <div
      className="relative mx-auto aspect-[554/560] w-full max-w-[554px]"
      role="img"
      aria-label="RemoteRecruit job board and candidate profile preview"
    >
      <span className="absolute left-[10.65%] top-[7.5%] aspect-square w-[4.15%] rounded-full bg-gradient-to-br from-[#52B4DA] to-[#1E3E85] shadow-sm" />

      <div className="absolute left-[17.85%] top-[8%] h-[83.2%] w-[66.5%] rounded-[34px] border border-[#F6F4FF] bg-white/75 shadow-[0_25px_55px_rgba(49,89,211,0.1)]" />

      <img
        src={findWorkSmall}
        srcSet={`${findWorkSmall} 315w, ${findWorkLarge} 630w`}
        sizes="(max-width: 640px) 60vw, 328px"
        alt=""
        className="absolute left-[21.5%] top-[11.6%] z-10 h-auto w-[59.2%] rounded-t-[14px]"
        width="630"
        height="352"
        loading="lazy"
        decoding="async"
      />

      <CircleLogo />

      <ProfileCard
        className="left-[5.8%] top-[51.1%]"
        role="Python Developer"
        name="Felonious Gru"
      />
      <ProfileCard
        className="left-[22.3%] top-[71.4%]"
        role="Front End Wizard"
        name="Mel Muselphiem"
        secondary
      />
    </div>
  );
}
