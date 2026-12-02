import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const base =
  'group inline-flex items-center justify-center gap-3 px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.12em] transition-all duration-500';

const variants = {
  solid: 'bg-orange text-ink hover:bg-warmwhite',
  outline: 'border border-warmwhite/30 text-warmwhite hover:border-orange hover:text-orange',
  ghost: 'text-warmwhite hover:text-orange',
};

export default function Button({
  to,
  href,
  children,
  variant = 'solid',
  className = '',
  icon = true,
  ...rest
}) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          size={16}
          className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      {content}
    </a>
  );
}