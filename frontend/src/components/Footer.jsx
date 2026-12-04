import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-[#f1e4e9] bg-white text-[#1A1A1A]">
    <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between md:py-12">
      <div>
        <Link to="/" className="inline-flex items-baseline gap-2" aria-label="Akberet Collection home">
          <span className="text-2xl font-bold tracking-[0.16em]">AKBERET</span>
          <span className="text-sm font-semibold tracking-[0.24em] text-[#c52d62]">COLLECTION</span>
        </Link>
        <p className="mt-3 max-w-md text-sm leading-6 text-[#6B7280]">
          Thoughtfully designed fashion, made to reflect your style.
        </p>
        <Link to="/gallery" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#c52d62] transition hover:gap-3">
          Explore our designs <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
      <a
        href="https://t.me/alpha_zu"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-full bg-[#229ED9] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#168ac2]"
      >
        Direct support on Telegram
      </a>
    </div>
    <div className="border-t border-[#f1e4e9] px-5 py-4 text-center text-xs text-[#6B7280] sm:px-8">
      © {new Date().getFullYear()} Akberet Collection. All rights reserved.
    </div>
  </footer>
);

export default Footer;
