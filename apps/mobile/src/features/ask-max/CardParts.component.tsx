import {
  Pressable,
  Text,
  fixedColors,
  islandColors,
  plantColours,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import type { PlantColour } from '@fibermax/design-system';
import type { ComponentProps, ReactNode } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Swap } from './ask-max.data';
import { MaxAvatar, PlantTile, ThinkingDots } from './IslandParts.component';
import { islandGeometry } from './useIslandShape.hook';
import { useBalancedWidth } from './useBalancedWidth.hook';

export const white = (alpha: number) => withAlpha(fixedColors.white, alpha);

type CardTopProps = {
  tag: string;
  mulling?: boolean;
  tagStyle?: ComponentProps<typeof Animated.View>['style'];
};

export function CardTop({ tag, mulling = false, tagStyle }: CardTopProps) {
  return (
    <View
      style={{
        height: 32,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <MaxAvatar dimension={28} />
        <Text variant="islandWho" ink={white(0.62)}>
          Max
        </Text>
      </View>
      <Animated.View style={[{ paddingRight: mulling ? 2 : 6 }, tagStyle]}>
        {mulling ? (
          <View style={{ height: 12.5, justifyContent: 'center' }}>
            <ThinkingDots size={6} gap={4} />
          </View>
        ) : (
          <Text variant="islandTag" ink={white(0.46)}>
            {tag}
          </Text>
        )}
      </Animated.View>
    </View>
  );
}

export function CardHead({ children }: { children: string }) {
  const balance = useBalancedWidth(children);
  return (
    <View style={[{ marginTop: 12, marginHorizontal: 4 }, balance.style]}>
      <Text
        variant="islandTitle"
        ink={fixedColors.white}
        accessibilityRole="header"
        onTextLayout={balance.onTextLayout}
      >
        {children}
      </Text>
    </View>
  );
}

export function CardSub({ children }: { children: string }) {
  return (
    <View style={{ marginTop: 6, marginHorizontal: 4 }}>
      <Text variant="islandBody" ink={white(0.64)}>
        {children}
      </Text>
    </View>
  );
}

export function SuggestionBox({ swap }: { swap: Swap }) {
  const { palette } = useTheme();
  return (
    <View
      style={{
        marginTop: 14,
        paddingTop: 12,
        paddingBottom: 12,
        paddingLeft: 12,
        paddingRight: 14,
        borderRadius: 26,
        backgroundColor: white(0.085),
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <PlantTile swap={swap} size="card" />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text variant="islandItem" ink={fixedColors.white}>
          {swap.title}
        </Text>
        <View style={{ marginTop: 3 }}>
          <Text variant="islandDetail" ink={white(0.6)}>
            {swap.why}
          </Text>
        </View>
      </View>
      <View style={{ alignSelf: 'flex-start', paddingTop: 1 }}>
        <Text variant="islandGrams" ink={palette.swatch}>{`+${swap.grams} g`}</Text>
      </View>
    </View>
  );
}

export function FitLine({ colour, children }: { colour?: PlantColour; children: string }) {
  const paint = colour ? plantColours[colour] : undefined;
  return (
    <View
      style={{
        marginTop: 13,
        marginHorizontal: 4,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 9,
      }}
    >
      {paint ? (
        <View
          style={{
            marginTop: 4,
            width: 11,
            height: 11,
            borderRadius: 5.5,
            backgroundColor: paint,
            boxShadow: [
              {
                offsetX: 0,
                offsetY: 0,
                blurRadius: 0,
                spreadDistance: 3,
                color: withAlpha(paint, 0.26),
              },
            ],
          }}
        />
      ) : null}
      <View style={{ flex: 1 }}>
        <Text variant="islandFit" ink={white(0.88)}>
          {children}
        </Text>
      </View>
    </View>
  );
}

type CardButtonProps = { label: string; primary?: boolean; onPress: () => void };

export function CardButton({ label, primary = false, onPress }: CardButtonProps) {
  const { palette } = useTheme();
  return (
    <Pressable
      feedback="button"
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={{
        flex: 1,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: primary ? palette.swatch : white(0.13),
      }}
    >
      <Text variant="islandButton" ink={primary ? islandColors.onAccent : fixedColors.white}>
        {label}
      </Text>
    </Pressable>
  );
}

export function CardButtons({ children }: { children: ReactNode }) {
  return <View style={{ marginTop: 16, flexDirection: 'row', gap: 10 }}>{children}</View>;
}

const BODY_TOP = 11;

export function CardBody({ children }: { children: ReactNode }) {
  const { top } = useSafeAreaInsets();
  const paddingTop = Math.max(BODY_TOP, top - islandGeometry.top);
  return (
    <View style={{ width: 370, paddingTop, paddingHorizontal: 16, paddingBottom: 16 }}>
      {children}
    </View>
  );
}
