import { Button as AntdButton, ConfigProvider } from 'antd';
import type { CSSProperties, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'outline' | 'text';
type Size = 'sm' | 'md' | 'lg';

export type ButtonProps = {
  children?: ReactNode;
  shape?: 'default' | 'circle' | 'round';
  variant?: Variant;
  size?: Size;
  danger?: boolean;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  type?: 'button' | 'submit';
  onClick?: () => void;
  color?: string;
  className?: string;
  style?: CSSProperties;
};

const variantMap = {
  primary: 'solid',
  secondary: 'filled',
  outline: 'outlined',
  text: 'text',
} as const;

const sizeMap = { sm: 'small', md: 'middle', lg: 'large' } as const;

export function Button({
  children,
  shape,
  variant = 'primary',
  size = 'md',
  danger = false,
  fullWidth = false,
  type = 'button',
  color,
  ...rest
}: ButtonProps) {
  const button = (
    <AntdButton
      color={danger ? 'danger' : 'primary'}
      variant={variantMap[variant]}
      size={sizeMap[size]}
      block={fullWidth}
      htmlType={type}
      {...rest}
      shape={shape}
    >
      {children}
    </AntdButton>
  );

  if (!color) return button;

  return <ConfigProvider theme={{ token: { colorPrimary: color } }}>{button}</ConfigProvider>;
}
