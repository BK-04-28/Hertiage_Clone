import Link from "next/link";

interface HeritageButtonProps {
  href: string;
  label: string;
  className?: string;
}

export default function HeritageButton({
  href,
  label,
  className = "",
}: HeritageButtonProps) {
  return (
    <Link href={href} className={`heritage-btn ${className}`}>
      <span>{label}</span>
      <span className="heritage-btn-bar" aria-hidden="true" />
      <span className="heritage-btn-arrow" aria-hidden="true">
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </span>
    </Link>
  );
}
