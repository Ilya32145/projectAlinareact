import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'outline' | 'text';
type Size = 'sm' | 'md' | 'lg';
type Shape = 'default' | 'circle' | 'round';

export type ButtonProps = {
  variant?: Variant;
  size?: Size;
  shape?: Shape;
  danger?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  color?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const cx = (...parts: Array<string | false | undefined>) => parts.filter(Boolean).join(' ');

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  shape = 'default',
  danger = false,
  loading = false,
  fullWidth = false,
  icon,
  color,
  type = 'button',
  disabled = false,
  className,
  style,
  ...rest
}: ButtonProps) => {
  const classes = cx(
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    shape !== 'default' && `btn--${shape}`,
    danger && 'btn--danger',
    fullWidth && 'btn--full-width',
    loading && 'btn--loading',
    className,
  );

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      style={{ ...(color ? ({ '--btn-color': color } as CSSProperties) : null), ...style }}
      {...rest}
    >
      {loading ? <span className="btn__spinner" aria-hidden /> : icon}
      {children}
    </button>
  );
};

export default Button;
