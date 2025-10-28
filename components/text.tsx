import { cn } from '../app/lib/utils';
import { cva, VariantProps } from 'class-variance-authority';
import { Text as RNText } from 'react-native';
import React from 'react';

export const textVariants = cva('', {
  variants: {
    size: {
      /** text-[11px] tracking-[-0.05px] leading-[14px] */
      '3xs': 'text-3xs leading-3xs tracking-3xs',
      /** text-[11px] tracking-[-0.05px] leading-[14px] */
      '2xs': 'text-2xs leading-2xs tracking-2xs',
      /** text-[13px] tracking-[-0.1px] leading-[18px] */
      xs: 'text-xs leading-xs tracking-xs',
      /** text-[14px] tracking-[-0.1px] leading-[20px] */
      sm: 'text-sm leading-sm tracking-sm',
      /** text-[16px] tracking-[-0.1px] leading-[22px] */
      md: 'text-md leading-md tracking-md',
      /** text-[18px] tracking-[-0.1px] leading-[26px] */
      lg: 'text-lg leading-lg tracking-lg',
      /** text-[20px] tracking-[-0.1px] leading-[28px] */
      xl: 'text-xl leading-xl tracking-xl',
      /** text-[24px] tracking-[-0.2px] leading-[32px] */
      '2xl': 'text-2xl leading-2xl tracking-2xl',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

type TextVariantProps = VariantProps<typeof textVariants>;
type TextProps = React.ComponentProps<typeof RNText> & React.RefAttributes<RNText>;

export function Text({ children, className, size, ...props }: TextProps & TextVariantProps) {
  return (
    <RNText className={cn(textVariants({ size }), className)} {...props}>
      {children}
    </RNText>
  );
}
