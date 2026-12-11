import { Mascot, MicrobeGlyph, Text, mix, withAlpha } from '@fibermax/design-system';
import type { MascotHandle } from '@fibermax/design-system';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import type { CreatorChallenge } from '../challenges.types';
import { thousands } from '../challenges.utils';
import { PillButton } from '../kit/PillButton.component';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import { usePop } from '../kit/usePop.hook';
import { Confetti } from './Confetti.component';

const BADGE = 124;
const HOPS = [420, 1050];

function Badge({ kind, colour }: { kind: number; colour: string }) {
  const ink = useChallengeInk();
  const pop = usePop(true, 240, false);
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          alignSelf: 'center',
          top: -54,
          width: BADGE,
          height: BADGE,
          borderRadius: BADGE / 2,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: mix(colour, ink.white, 0.86),
          boxShadow: [
            { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: 5, color: colour },
            { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: 11, color: ink.white },
            { offsetX: 0, offsetY: 16, blurRadius: 32, color: withAlpha(colour, 0.4) },
          ],
        },
        pop,
      ]}
    >
      <MicrobeGlyph kind={kind} size={78} plain />
    </Animated.View>
  );
}

function useHops() {
  const maxRef = useRef<MascotHandle>(null);
  useEffect(() => {
    const [firstAt = 0, secondAt = 0] = HOPS;
    const first = setTimeout(() => {
      maxRef.current?.hop();
    }, firstAt);
    const second = setTimeout(() => {
      maxRef.current?.hop();
    }, secondAt);
    return () => {
      clearTimeout(first);
      clearTimeout(second);
    };
  }, []);
  return maxRef;
}

function FinishWords({ challenge, colour }: { challenge: CreatorChallenge; colour: string }) {
  const ink = useChallengeInk();
  return (
    <>
      <Text variant="caption1" ink={colour} emphasized size={12.5} leading={14} tracking={0.04}>
        CHALLENGE FINISHED
      </Text>
      <View style={{ marginTop: 8 }}>
        <Text variant="largeTitle" align="center" size={30} leading={32}>
          {`${challenge.title}, done!`}
        </Text>
      </View>
      <View style={{ marginTop: 8 }}>
        <Text variant="body" align="center" size={15} leading={21} ink={withAlpha(ink.ink, 0.76)}>
          {challenge.line}
        </Text>
      </View>
      <View style={{ marginTop: 12 }}>
        <Text variant="footnote" color="textMuted" emphasized align="center" size={13} leading={17}>
          {`You and ${thousands(challenge.finishedCount)} others finished.`}
        </Text>
      </View>
    </>
  );
}

function FinishButtons({ colour, onDone }: { colour: string; onDone: () => void }) {
  const [shared, setShared] = useState(false);
  return (
    <View style={{ flexDirection: 'row', gap: 10, marginTop: 18, alignSelf: 'stretch' }}>
      <View style={{ flex: 1 }}>
        <PillButton
          label={shared ? 'Shared with friends' : 'Tell my friends'}
          quiet
          tall
          disabled={shared}
          onPress={() => {
            setShared(true);
          }}
        />
      </View>
      <View style={{ flex: 1 }}>
        <PillButton label="Done" colour={colour} tall onPress={onDone} />
      </View>
    </View>
  );
}

export function FinishCard({
  challenge,
  onDone,
}: {
  challenge: CreatorChallenge;
  onDone: () => void;
}) {
  const ink = useChallengeInk();
  const colour = ink.chip(challenge.kind);
  const { width, height } = useWindowDimensions();
  const pop = usePop(true, 0, false);
  const maxRef = useHops();
  return (
    <Animated.View
      entering={FadeIn.duration(220)}
      exiting={FadeOut.duration(220)}
      accessibilityViewIsModal
      accessibilityLabel={`${challenge.title}, finished`}
      style={[
        StyleSheet.absoluteFill,
        {
          zIndex: 26,
          justifyContent: 'center',
          paddingHorizontal: 22,
          backgroundColor: withAlpha(ink.ink, 0.22),
        },
      ]}
    >
      <Animated.View
        style={[
          {
            paddingTop: 92,
            paddingHorizontal: 22,
            paddingBottom: 22,
            borderRadius: 34,
            borderCurve: 'continuous',
            alignItems: 'center',
            backgroundImage: `linear-gradient(180deg, ${mix(colour, ink.white, 0.84)}, ${ink.white} 55%)`,
            boxShadow: [
              { offsetX: 0, offsetY: 30, blurRadius: 70, color: withAlpha(ink.ink, 0.28) },
            ],
          },
          pop,
        ]}
      >
        <Badge kind={challenge.kind} colour={colour} />
        <View style={{ position: 'absolute', right: 6, top: -70 }}>
          <Mascot ref={maxRef} pose="joy" size="small" />
        </View>
        <FinishWords challenge={challenge} colour={colour} />
        <FinishButtons colour={colour} onDone={onDone} />
      </Animated.View>
      <Confetti x={width / 2} y={height * 0.39} />
    </Animated.View>
  );
}
