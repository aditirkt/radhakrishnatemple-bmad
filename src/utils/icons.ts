import { SVGIconProps } from '@/types/icons';

import { theme } from './tailwind';

export function getPathFill(variant: SVGIconProps['variant'], defaultColor?: string) {
  const colors = theme().colors;
  switch (variant) {
    case 'primary':
      return colors['button'];
    case 'primary-dark':
      return colors['primary'];
    case 'light-brown':
      return colors['light-brown'];
    case 'secondary':
      return colors['milky'];
    case 'sme-icon-primary':
      return 'bg-transparent';
    default:
      return defaultColor || colors['heading'];
  }
}

export function getInvertedPathFill(variant: SVGIconProps['variant'], defaultColor?: string) {
  const colors = theme().colors;
  switch (variant) {
    case 'secondary':
      return colors['button'];
    default:
      return defaultColor || colors['milky'];
  }
}

export const getSVGFillClassObject = (variant: SVGIconProps['variant']) => ({
  'bg-button hover:bg-button/[0.8]': variant === 'primary',
  'bg-milky hover:bg-milky/[0.8]': variant === 'secondary',
  'bg-primary-text hover:bg-primary/[0.8]': variant === 'primary-dark',
  'bg-light-brown hover:bg-light-brown/[0.8]': variant === 'light-brown',
  'bg-heading hover:bg-heading/[0.8]': variant === 'default' || !variant,
});
