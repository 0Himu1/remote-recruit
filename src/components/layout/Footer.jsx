import footerBackground from '../../assets/images/footer-background.svg';
import footerLogo from '../../assets/images/footer-logo.svg';
import footerMark from '../../assets/images/footer-mark.svg';
import facebookIcon from '../../assets/images/social-facebook.svg';
import instagramBackground from '../../assets/images/social-instagram-bg.svg';
import instagramIcon from '../../assets/images/social-instagram.svg';
import linkedinIcon from '../../assets/images/social-linkedin.svg';
import snapchatIcon from '../../assets/images/social-snapchat.svg';
import twitterIcon from '../../assets/images/social-twitter.svg';
import xIcon from '../../assets/images/social-x.svg';

const socialLinks = [
  { label: 'Facebook', icon: facebookIcon },
  { label: 'Instagram', icon: instagramIcon, background: instagramBackground },
  { label: 'X', icon: xIcon, complete: true },
  { label: 'Twitter', icon: twitterIcon },
  { label: 'LinkedIn', icon: linkedinIcon },
  { label: 'Snapchat', icon: snapchatIcon, complete: true },
];

function SocialLink({ background, complete, icon, label }) {
  return (
    <span
      role="img"
      aria-label={label}
      className="relative grid h-8 w-8 place-items-center rounded-full"
    >
      {complete ? (
        <img
          src={icon}
          alt=""
          className="h-8 w-8"
          loading="lazy"
          decoding="async"
          width="32"
          height="32"
        />
      ) : (
        <>
          {background ? (
            <img
              src={background}
              alt=""
              className="absolute inset-0 h-8 w-8"
              loading="lazy"
              decoding="async"
              width="32"
              height="32"
            />
          ) : (
            <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[rgba(235,237,255,0.15)] to-[rgba(173,184,255,0.15)]" />
          )}
          <img
            src={icon}
            alt=""
            className="relative h-[18px] w-[18px]"
            loading="lazy"
            decoding="async"
            width="18"
            height="18"
          />
        </>
      )}
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-0 h-[569px] overflow-hidden min-[1200px]:-mt-[219px]">
      <div className="absolute inset-x-0 top-0 h-[634px] w-full">
        <img
          src={footerBackground}
          alt=""
          className="block h-full w-full"
          loading="lazy"
          decoding="async"
          width="1440"
          height="634"
        />
      </div>

      <div className="relative mx-auto h-full max-w-[1440px]">
        <div className="absolute left-1/2 top-[245px] flex w-[calc(100%-40px)] max-w-[1040px] -translate-x-1/2 flex-col items-center gap-8 lg:top-[319px] lg:flex-row lg:justify-between lg:gap-0">
          <a href="#top" aria-label="RemoteRecruit home">
            <img
              src={footerLogo}
              alt="RemoteRecruit"
              className="h-[74px] w-[184px]"
              loading="lazy"
              decoding="async"
              width="184"
              height="74"
            />
          </a>

          <div aria-label="Social media" className="flex gap-[10px] lg:mr-[18px]">
            {socialLinks.map((social) => (
              <SocialLink key={social.label} {...social} />
            ))}
          </div>
        </div>

        <div className="absolute left-0 right-0 top-[493px] h-px bg-[#8BA3CC]/50" />
        <a
          href="#top"
          aria-label="Back to top"
          className="absolute left-1/2 top-[517px] -translate-x-1/2 transition hover:-translate-y-0.5"
        >
          <img
            src={footerMark}
            alt=""
            className="h-8 w-10"
            loading="lazy"
            decoding="async"
            width="40"
            height="32"
          />
        </a>
      </div>
    </footer>
  );
}
