import { View, ScrollView, Text as RNText } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ComparisonSection } from '@/components/ComparisonSection';

export default function Home() {
  const insets = useSafeAreaInsets();

  const sampleText =
    'The quick brown fox jumps over the lazy dog. This is a multi-line text sample to demonstrate line-height behavior.';

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-6 py-8" style={{ paddingTop: insets.top + 32 }}>
        <RNText style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 8 }}>
          NativeWind Line-Height Bug
        </RNText>
        <RNText style={{ fontSize: 15, color: '#6b7280', marginBottom: 32 }}>
          Comparing NativeWind (not working) vs Inline Styles (working)
        </RNText>

        <ComparisonSection
          size="3xs"
          fontSize={11}
          lineHeight={13}
          letterSpacing={0}
          sampleText={sampleText}
        />

        <ComparisonSection
          size="sm"
          fontSize={15}
          lineHeight={20}
          letterSpacing={-0.23}
          sampleText={sampleText}
        />

        <ComparisonSection
          size="md"
          fontSize={17}
          lineHeight={22}
          letterSpacing={-0.43}
          sampleText={sampleText}
        />

        <ComparisonSection
          size="lg"
          fontSize={18}
          lineHeight={26}
          letterSpacing={-0.44}
          sampleText={sampleText}
        />

        <ComparisonSection
          size="2xl"
          fontSize={24}
          lineHeight={32}
          letterSpacing={0}
          sampleText={sampleText}
        />

        <View style={{ paddingBottom: insets.bottom + 16 }} />
      </View>
    </ScrollView>
  );
}
