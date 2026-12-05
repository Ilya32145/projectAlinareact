import { Carousel as AntdCarousel } from 'antd';
import type { Key, ReactNode } from 'react';

export type CarouselProps<T> = {
  items: T[]; // любые данные
  renderItem: (item: T) => ReactNode; // как нарисовать один слайд
  getKey?: (item: T, index: number) => Key;
  slidesToShow?: number; // сколько слайдов видно сразу
  arrows?: boolean;
  dots?: boolean;
  autoplay?: boolean;
  gap?: number; // расстояние между слайдами, px
};

export function Carousel<T>({
  items,
  renderItem,
  getKey,
  slidesToShow = 1,
  arrows = true,
  dots = true,
  autoplay = false,
  gap = 16,
}: CarouselProps<T>) {
  return (
    <AntdCarousel
      arrows={arrows}
      dots={dots}
      autoplay={autoplay}
      slidesToShow={slidesToShow}
      infinite={false}
    >
      {items.map((item, i) => (
        <div key={getKey ? getKey(item, i) : i}>
          <div style={{ padding: `0 ${gap / 2}px` }}>{renderItem(item)}</div>
        </div>
      ))}
    </AntdCarousel>
  );
}
