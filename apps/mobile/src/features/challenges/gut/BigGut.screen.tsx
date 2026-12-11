import {
  Mascot,
  Text,
  VerticalGradient,
  tabHeader,
  usePrefersReducedMotion,
} from '@fibermax/design-system';
import type { MascotHandle } from '@fibermax/design-system';
import { useEffect, useMemo, useRef } from 'react';
import { View, useWindowDimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { gutFollowers } from '../challenges.data';
import { thousands } from '../challenges.utils';
import { ChallengePage } from '../kit/ChallengePage.component';
import { SayBubble } from '../kit/SayBubble.component';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import { CrowdColony } from './CrowdColony.component';
import { FlyingChips } from './FlyingChips.component';
import { gutLayout } from './gut.motion';
import { GutPills } from './GutPills.component';
import { GutTally } from './GutTally.component';
import { UnlockCard } from './UnlockCard.component';
import { useFocused } from '../kit/useFocused.hook';
import { useBigGut } from './useBigGut.hook';
import { useCrowd } from './useCrowd.hook';
import type { Crowd } from './useCrowd.hook';
import { YoursTag } from './YoursTag.component';

const MOUTH_DEPTH = 0.63;
const BURST_Y = 320;
const SAY_ROOM = 60;
const SAY_LINE = 44;

function LiveSub({ feeding }: { feeding: number }) {
  const ink = useChallengeInk();
  const still = usePrefersReducedMotion();
  const pulse = useSharedValue(1);
  useEffect(() => {
    if (still) return;
    pulse.set(
      withRepeat(
        withSequence(withTiming(0.25, { duration: 800 }), withTiming(1, { duration: 800 })),
        -1,
      ),
    );
  }, [pulse, still]);
  const dot = useAnimatedStyle(() => ({ opacity: pulse.get() }));
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Animated.View
        style={[
          { width: 7, height: 7, borderRadius: 3.5, marginRight: 6, backgroundColor: ink.deep },
          dot,
        ]}
      />
      <Text variant="footnote" color="textMuted" emphasized size={13} leading={15.6} tabularNumbers>
        {`${feeding} feeding now · ${thousands(gutFollowers)} followers, one gut`}
      </Text>
    </View>
  );
}

function Say({ text, on, top }: { text: string; on: boolean; top: number }) {
  const shown = useSharedValue(0);
  useEffect(() => {
    shown.set(withTiming(on ? 1 : 0, { duration: 250 }));
  }, [on, shown]);
  const style = useAnimatedStyle(() => ({ opacity: shown.get() }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          zIndex: 5,
          left: 24,
          right: 24,
          top: top - SAY_ROOM,
          height: SAY_ROOM + SAY_LINE,
          alignItems: 'center',
          justifyContent: 'flex-end',
        },
        style,
      ]}
    >
      {text ? <SayBubble text={text} tail="bottom" /> : null}
    </Animated.View>
  );
}

function GutBackdrop({
  picture,
  width,
  height,
  veil,
}: {
  picture: Crowd['picture'];
  width: number;
  height: number;
  veil: number;
}) {
  const ink = useChallengeInk();
  return (
    <>
      <View style={{ position: 'absolute', left: 0, top: 0 }}>
        <CrowdColony
          picture={picture}
          width={width}
          height={height}
          label="One giant gut colony fed by every follower"
        />
      </View>
      <VerticalGradient
        style={{ position: 'absolute', left: 0, right: 0, top: 0, height: veil }}
        stops={[
          { offset: 0, colour: ink.sky },
          { offset: 0.62, colour: ink.sky },
          { offset: 0.8, colour: ink.sky, opacity: 0.7 },
          { offset: 1, colour: ink.sky, opacity: 0 },
        ]}
      />
    </>
  );
}

export function GutScreen() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const shift = Math.max(0, insets.top - tabHeader.statusAllowance);
  const focused = useFocused();
  const box = useMemo(
    () => ({
      x0: gutLayout.crowdSide,
      x1: width - gutLayout.crowdSide,
      y0: gutLayout.crowdTop + shift,
      y1: gutLayout.crowdBottom + shift,
    }),
    [shift, width],
  );
  const crowd = useCrowd({
    width,
    height,
    box,
    count: gutLayout.crowdSlots,
    start: gutLayout.crowdStart,
    running: focused,
  });
  const centre = width / 2;
  const maxTop = gutLayout.maxTop + shift;
  const mouth = useMemo(
    () => ({ x: centre, y: maxTop + gutLayout.maxSize * MOUTH_DEPTH }),
    [centre, maxTop],
  );
  const burstFrom = useMemo(() => ({ x: centre, y: BURST_Y + shift }), [centre, shift]);
  const clampY = useMemo(
    () => [gutLayout.yoursClampTop + shift, gutLayout.yoursClampBottom + shift] as const,
    [shift],
  );
  const maxRef = useRef<MascotHandle>(null);
  const gut = useBigGut({ crowd, focused, maxRef, mouth, burstFrom, clampY });
  return (
    <ChallengePage
      title="The Big Gut"
      sub={<LiveSub feeding={gut.feeding} />}
      full
      cta={gut.cta}
      overlay={
        gut.unlock ? (
          <UnlockCard
            name={gut.unlock}
            top={gutLayout.unlockTop + shift}
            onClose={gut.closeUnlock}
          />
        ) : null
      }
    >
      <GutBackdrop
        picture={crowd.picture}
        width={width}
        height={height}
        veil={gutLayout.veil + shift}
      />
      <GutPills pills={gut.pills} top={gutLayout.feedTop + shift} />
      <GutTally total={gut.total} top={gutLayout.tallyTop + shift} unlocks={gut.unlocks} />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          zIndex: 4,
          left: centre - gutLayout.maxSize / 2,
          top: maxTop,
        }}
      >
        <Mascot ref={maxRef} pose={gut.pose} size="pedestal" />
      </View>
      <Say text={gut.bubble.text} on={gut.bubble.on} top={gutLayout.sayTop + shift} />
      <FlyingChips chips={gut.chips} top={gutLayout.chipRow + shift} mouth={mouth} />
      {gut.yours ? <YoursTag key={gut.yours.id} x={gut.yours.x} y={gut.yours.y} /> : null}
    </ChallengePage>
  );
}
