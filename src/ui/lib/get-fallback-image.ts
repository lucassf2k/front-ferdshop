import type { SyntheticEvent } from 'react';
import emptyProductImage from '@/ui/assets/empty-product.png';

export const getFallbackImage = () => {
  return (e: SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = emptyProductImage;
  };
};
