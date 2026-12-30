import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';

const base = 'group relative inline-flex items-center justify-center gap-3 overflow-hidden px-8 py-4 font-display text-sm font-medium uppercase tracking-[0.12em] transition-colors duration-500';

const variants = {
  solid: 'bg-lemon text-ink hover:bg-buttermilk',
  outline: 'border border-buttermilk/30 text-buttermilk hover:border-lemon hover:text-lemon',
  ghost: 'text-buttermilk hover:text-lemon',
};

export default function Button({ to, href, children, variant = 'solid', className = '', icon = true, ...rest }) {
  const btnRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btnRef.current, {
      x: x * 0.2,
      y: y * 0.2,
      duration: 0.4,
      ease: 'power3.out',
    });
  };

  const handleMouseLeave = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.3)',
    });
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && (
        <ArrowUpRight
          size={16}
          className="relative z-10 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      )}
    </>
  );

  const cls = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link
        to={to}
        ref={btnRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cls}
        {...rest}
      >
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cls}
      {...rest}
    >
      {content}
    </a>
  );
}