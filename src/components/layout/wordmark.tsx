import { Link } from "react-router-dom";
export const Wordmark = ({ light }: { light?: boolean }) => (
  <Link to="/" aria-label="Reskill Campus home" className={`flex items-center gap-2 text-[15px] font-extrabold leading-[.95] tracking-tight no-underline ${light ? "text-white" : "text-accent"}`}>
    <svg viewBox="0 0 26 26" className="size-[26px]" aria-hidden="true"><rect width="26" height="26" fill="#1747FF" /><path d="M6 20V6h8a4 4 0 010 8H6m7 0l6 6" stroke="#F4F3EF" strokeWidth="2.6" fill="none" /></svg>
    <span>RESKILL<br />CAMPUS</span>
  </Link>
);
