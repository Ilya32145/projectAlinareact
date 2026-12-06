import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';
import styles from './Button.module.scss';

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
    styles.root,
    styles[variant],
    styles[size],
    shape !== 'default' && styles[shape],
    danger && styles.danger,
    fullWidth && styles.fullWidth,
    loading && styles.loading,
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
      {loading ? <span className={styles.spinner} aria-hidden /> : icon}
      {children}
    </button>
  );
};

export default Button;
