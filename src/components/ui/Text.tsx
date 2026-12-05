import type { CSSProperties, ReactNode } from 'react';

const fonts = {
  main: "'Beatrice', sans-serif",
} as const;

const variants = {
  h1: { tag: 'h1', fontSize: 32, fontWeight: 700, font: fonts.main },
  h2: { tag: 'h2', fontSize: 24, fontWeight: 600, font: fonts.main },
  body: { tag: 'p', fontSize: 15, fontWeight: 500, font: fonts.main },
  caption: { tag: 'span', fontSize: 12, fontWeight: 400, font: fonts.main },
  label: { tag: 'span', fontSize: 20, fontWeight: 400, font: fonts.main },
} as const;

type TextProps = {
  children: ReactNode;
  variant?: keyof typeof variants;
  color?: string;
  weight?: number;
  style?: CSSProperties;
};

export function Text({ children, variant = 'body', color, weight, style }: TextProps) {
  const { tag: Tag, fontSize, fontWeight, font } = variants[variant];

  return (
    <Tag
      style={{
        margin: 0,
        fontFamily: font,
        fontSize,
        fontWeight: weight ?? fontWeight,
        color,
        ...(variant === 'label' && {
          textTransform: 'uppercase' as const,
          letterSpacing: '0.15em',
          lineHeight: 1.7,
        }),
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
