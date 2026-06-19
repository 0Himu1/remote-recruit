import Button from '../ui/Button.jsx';
import remoteRecruitLogo from '../../assets/images/footer-logo.svg';

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 h-[72px] bg-transparent text-white sm:h-20">
      <nav className="flex h-full w-full items-center justify-between px-5 sm:px-8 lg:px-[3.75%]">
        <a href="#top" aria-label="RemoteRecruit home">
          <img
            src={remoteRecruitLogo}
            alt="RemoteRecruit"
            className="h-auto w-[122px]"
            width="122"
            height="49"
            loading="eager"
            decoding="async"
          />
        </a>

        <div className="flex items-center gap-4 sm:gap-6">
          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Sign in is not available in this demo"
            className="cursor-not-allowed text-xs font-semibold text-white/70 sm:text-sm"
          >
            Sign In
          </button>
          <Button href="#pricing" size="sm" className="bg-brand-400 !text-[#11142D] hover:bg-white">
            Sign Up
          </Button>
        </div>
      </nav>
    </header>
  );
}
