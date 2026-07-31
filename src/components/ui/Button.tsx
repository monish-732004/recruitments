import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger';
  icon?: ReactNode;
  children: ReactNode;
}

export default function Button({
  variant = 'primary',
  icon,
  children,
  className = '',
  onClick,
  ...rest
}: ButtonProps) {
  const base =
    'ripple relative inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium tracking-wide transition-all duration-200 ease-out active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 cursor-pointer select-none';

  const variants: Record<string, string> = {
    primary:
      'border border-primary/40 bg-primary/10 text-primary hover:scale-[1.03] hover:bg-primary/20 hover:border-primary hover:shadow-[0_0_18px_rgba(0,255,65,0.45)]',
    ghost:
      'border border-border bg-card/40 text-secondary hover:scale-[1.03] hover:text-primary hover:border-primary/60 hover:shadow-[0_0_14px_rgba(0,255,65,0.25)]',
    danger:
      'border border-danger/40 bg-danger/10 text-danger hover:scale-[1.03] hover:bg-danger/20 hover:border-danger hover:shadow-[0_0_18px_rgba(255,68,68,0.4)]',
  };

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const span = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    span.className = 'ripple-span';
    span.style.width = span.style.height = `${size}px`;
    span.style.left = `${event.clientX - rect.left - size / 2}px`;
    span.style.top = `${event.clientY - rect.top - size / 2}px`;
    target.appendChild(span);
    setTimeout(() => span.remove(), 600);

    onClick?.(event);
  }

  return (
    <button className={`${base} ${variants[variant]} ${className}`} onClick={handleClick} {...rest}>
      {icon}
      {children}
    </button>
  );
}
