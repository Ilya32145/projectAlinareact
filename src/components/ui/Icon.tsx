import type { ComponentType, CSSProperties } from 'react';

export type IconProps = {
  src?: string; // картинка (img)
  component?: ComponentType<{ style?: CSSProperties }>; // иконка из antd
  size?: number; // размер в пикселях
  radius?: number | string; // скругление: 8, '50%' и т.д.
  alt?: string;
};

export function Icon({ src, component: Component, size = 24, radius = 0, alt = '' }: IconProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        style={{ borderRadius: radius, objectFit: 'contain', display: 'block' }}
      />
    );
  }

  if (Component) {
    return <Component style={{ fontSize: size, borderRadius: radius }} />;
  }

  return null;
}
