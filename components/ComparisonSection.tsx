import { View, Text as RNText } from 'react-native';
import { Text } from '@/components/text';
import { VariantProps } from 'class-variance-authority';
import { textVariants } from '@/components/text';

type TextSize = NonNullable<VariantProps<typeof textVariants>['size']>;

interface ComparisonSectionProps {
  size: TextSize;
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  sampleText: string;
}

export function ComparisonSection({
  size,
  fontSize,
  lineHeight,
  letterSpacing,
  sampleText,
}: ComparisonSectionProps) {
  return (
    <View style={{ marginBottom: 32 }}>
      <RNText style={{ fontSize: 16, fontWeight: '600', marginBottom: 12 }}>
        Size {size}: {fontSize}px font / {lineHeight}px line-height
      </RNText>

      <View style={{ marginBottom: 16 }}>
        <RNText style={{ fontSize: 13, color: '#ef4444', marginBottom: 8 }}>
          ❌ With NativeWind (bug - line-height not applied):
        </RNText>
        <View style={{ backgroundColor: '#f3f4f6', padding: 12, borderRadius: 8 }}>
          <Text size={size}>{sampleText}</Text>
        </View>
      </View>

      <View>
        <RNText style={{ fontSize: 13, color: '#10b981', marginBottom: 8 }}>
          ✅ With Inline Styles (working):
        </RNText>
        <View style={{ backgroundColor: '#f3f4f6', padding: 12, borderRadius: 8 }}>
          <RNText style={{ fontSize, lineHeight, letterSpacing }}>{sampleText}</RNText>
        </View>
      </View>
    </View>
  );
}
