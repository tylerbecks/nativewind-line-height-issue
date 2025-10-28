import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const tShirtSizes = ['2xl', 'xl', 'lg', 'md', 'sm', 'xs', '2xs'];

const customTwMerge = extendTailwindMerge({
  extend: {
    theme: {
      leading: tShirtSizes,
      tracking: tShirtSizes,
    },
    classGroups: {
      'font-size': [
        { 'text-button': tShirtSizes },
        { 'text-display': tShirtSizes },
        { 'text-heading': tShirtSizes },
        { 'text-eyebrow': tShirtSizes },
        { 'text-input': tShirtSizes },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}
