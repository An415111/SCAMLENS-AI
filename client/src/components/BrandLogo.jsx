import { Link } from 'react-router-dom';

export default function BrandLogo({ to = '/', size = 'md', showTagline = false }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-10 w-10' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-[17px]';

  const content = (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${iconSize} rounded-[11px] bg-brand flex items-center justify-center shadow-sm shrink-0`}
      >
        <svg viewBox="0 0 36 36" fill="none" className="w-[78%] h-[78%]" aria-hidden="true">
          <path
            d="M18 5.5L28 9.8V17.2C28 23.2 23.8 28.4 18 30.5C12.2 28.4 8 23.2 8 17.2V9.8L18 5.5Z"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <circle cx="17.1" cy="17" r="4.1" stroke="#DDF6EB" strokeWidth="2.2" />
          <path
            d="M20.2 20.1L23 22.9"
            stroke="#DDF6EB"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`${textSize} font-bold tracking-tight text-ink`}>
          ScamLens <span className="text-brand">AI</span>
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-muted mt-1">
            Detect. Understand. Stay Safe.
          </span>
        )}
      </span>
    </span>
  );

  if (!to) return content;
  return (
    <Link to={to} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
}
