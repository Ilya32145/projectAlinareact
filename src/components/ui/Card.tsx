import { Card as AntdCard } from 'antd';
import type { ReactNode } from 'react';

export type CardProps = {
  title: string;
  description?: string;
  image?: string;
  direction?: 'vertical' | 'horizontal'; // картинка сверху или слева
  actions?: ReactNode; // например, <Button>
  hoverable?: boolean;
  onClick?: () => void;
};

export function Card({
  title,
  description,
  image,
  direction = 'vertical',
  actions,
  hoverable = false,
  onClick,
}: CardProps) {
  const isHorizontal = direction === 'horizontal';

  const picture = image && (
    <img
      src={image}
      alt={title}
      draggable={false}
      style={
        isHorizontal
          ? { width: 120, height: 120, objectFit: 'cover', borderRadius: 8 }
          : { width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block' }
      }
    />
  );

  const text = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <h3 style={{ margin: 0 }}>{title}</h3>
      {description && <p style={{ margin: 0, opacity: 0.7 }}>{description}</p>}
      {actions}
    </div>
  );

  return (
    <AntdCard
      hoverable={hoverable}
      onClick={onClick}
      cover={isHorizontal ? undefined : picture}
      styles={isHorizontal ? { body: { display: 'flex', gap: 16, padding: 12 } } : undefined}
    >
      {isHorizontal && picture}
      {text}
    </AntdCard>
  );
}
