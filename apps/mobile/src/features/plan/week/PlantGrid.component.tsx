import {
  GlyphTile,
  NewBadge,
  Pressable,
  Text,
  foodColours,
  foodSwatch,
  keyframeValue,
  useKeyframes,
} from '@fibermax/design-system';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { EatenPlant } from '@/shared/plants';
import { capitalise } from '@/shared/plants';
import { popoverOpen } from '../plan.motion';
import { usePlanSurface } from '../plan-surface.context';
import { plantTileShare, popoverSpot, popsAbove } from '../plan.utils';
import { usePlanInk } from '../usePlanInk.hook';
import { PlantPopover } from './PlantPopover.component';
import type { PopoverExit } from './PlantPopover.component';
import { useFreshPop } from '../useFreshPop.hook';

const COLUMNS = 4;
const ROW_GAP = 16;
const COLUMN_GAP = 6;
const TILE = 62;
const GLYPH = 42;
const TILE_BLOCK = 86;
const POP_INSET = 4;
const POP_SHIFT = 16;
const FRESH_STEP = 90;
const POP_GAP = 12;
const FALLBACK_HEIGHT = 200;

type TileProps = {
  plant: EatenPlant;
  isNew: boolean;
  open: boolean;
  freshIndex: number;
  width: number;
  onPress: (iconTop: number) => void;
};

function useOpenBump(open: boolean) {
  const bump = useKeyframes();
  const { play } = bump;
  useEffect(() => {
    if (open) play(popoverOpen.tile);
  }, [open, play]);
  return useAnimatedStyle(() => ({
    transform: [
      {
        scale: keyframeValue(
          bump.progress.get(),
          popoverOpen.tileScale.offsets,
          popoverOpen.tileScale.values,
        ),
      },
    ],
  }));
}

function PlantTile({ plant, isNew, open, freshIndex, width, onPress }: TileProps) {
  const ink = usePlanInk();
  const chip = foodSwatch(ink.theme.family, plant.kind).chip;
  const popStyle = useFreshPop(freshIndex >= 0, freshIndex * FRESH_STEP);
  const bumpStyle = useOpenBump(open);
  const iconRef = useRef<ComponentRef<typeof View>>(null);
  const name = capitalise(plant.name);
  const nameInk = [ink.ink, ink.number][Number(open)];
  const { markInside } = usePlanSurface();
  return (
    <View style={{ width, marginBottom: ROW_GAP }} onStartShouldSetResponderCapture={markInside}>
      <Pressable
        feedback="plant"
        accessibilityLabel={name}
        accessibilityState={{ expanded: open }}
        onPress={() => {
          iconRef.current?.measureInWindow((_x, y) => {
            onPress(y);
          });
        }}
        style={{ alignItems: 'center', gap: 8 }}
      >
        <Animated.View ref={iconRef} style={[popStyle, bumpStyle]}>
          <GlyphTile
            kind={plant.kind}
            size={TILE}
            glyphSize={GLYPH}
            background={ink.tinted(chip, plantTileShare(open, isNew))}
            foodColour={plant.colour ? foodColours[plant.colour] : null}
          />
        </Animated.View>
        <Text variant="caption1" numberOfLines={1} ink={nameInk} size={12} leading={14.4}>
          {name}
        </Text>
      </Pressable>
      {isNew ? <NewBadge right={2} /> : null}
    </View>
  );
}

type Leaving = { plant: EatenPlant; spot: ReturnType<typeof popoverSpot>; exit: PopoverExit };

const exitFor = (closingOnly: boolean): PopoverExit => (closingOnly ? 'dismiss' : 'snap');

type LayerProps = {
  leaving: Leaving | null;
  openPlant: EatenPlant | undefined;
  spot: Leaving['spot'];
  onMeasure: (height: number) => void;
  onGone: () => void;
};

function PopoverLayer({ leaving, openPlant, spot, onMeasure, onGone }: LayerProps) {
  return (
    <View
      pointerEvents="box-none"
      style={{ position: 'absolute', left: -POP_SHIFT, right: -POP_SHIFT, top: 0, bottom: 0 }}
    >
      {leaving ? (
        <PlantPopover
          key={`out-${leaving.plant.kind}`}
          plant={leaving.plant}
          spot={leaving.spot}
          closing={leaving.exit}
          onMeasure={onMeasure}
          onGone={onGone}
        />
      ) : null}
      {openPlant ? (
        <PlantPopover
          key={openPlant.kind}
          plant={openPlant}
          spot={spot}
          closing={null}
          onMeasure={onMeasure}
        />
      ) : null}
    </View>
  );
}

type PlantGridProps = {
  plants: readonly EatenPlant[];
  open: number | null;
  onOpen: (kind: number | null) => void;
  fresh: ReadonlySet<number>;
};

function usePlacement(open: number | null) {
  const [popHeight, setPopHeight] = useState(FALLBACK_HEIGHT);
  const [iconTop, setIconTop] = useState(0);
  const revealedRef = useRef<number | null>(null);
  const { keepInView } = usePlanSurface();
  const anchor = (top: number) => {
    revealedRef.current = null;
    setIconTop(top);
  };
  const onMeasure = (height: number) => {
    setPopHeight(height);
    if (open === null || revealedRef.current === open) return;
    revealedRef.current = open;
    const above = popsAbove(iconTop, TILE_BLOCK, height);
    keepInView(above ? iconTop - POP_GAP - height : iconTop + TILE_BLOCK + POP_GAP - 2, height);
  };
  return { popHeight, roomAbove: popsAbove(iconTop, TILE_BLOCK, popHeight), anchor, onMeasure };
}

function useOutsideClose(
  closing: Leaving | undefined,
  setLeaving: (leaving: Leaving) => void,
  onOpen: (kind: number | null) => void,
) {
  const { onOutsidePress } = usePlanSurface();
  useEffect(() => {
    if (!closing) return undefined;
    onOutsidePress(() => {
      setLeaving(closing);
      onOpen(null);
    });
    return () => {
      onOutsidePress(null);
    };
  });
}

export function PlantGrid({ plants, open, onOpen, fresh }: PlantGridProps) {
  const [width, setWidth] = useState(0);
  const placement = usePlacement(open);
  const [leaving, setLeaving] = useState<Leaving | null>(null);
  const dropLeaving = useCallback(() => {
    setLeaving(null);
  }, []);
  const newestFirst = [...plants].reverse();
  const freshList = newestFirst.filter((plant) => fresh.has(plant.kind)).map((plant) => plant.kind);
  const cell = Math.max(0, (width - COLUMN_GAP * (COLUMNS - 1)) / COLUMNS);
  const openIndex = newestFirst.findIndex((plant) => plant.kind === open);
  const openPlant = newestFirst[openIndex];
  const spot = popoverSpot({
    index: openIndex,
    columns: COLUMNS,
    cell,
    gap: COLUMN_GAP,
    inner: width + POP_INSET * 2,
    inset: POP_INSET,
    rowHeight: TILE_BLOCK + ROW_GAP,
    tileHeight: TILE_BLOCK,
    popHeight: placement.popHeight,
    roomAbove: placement.roomAbove,
  });
  useOutsideClose(openPlant && { plant: openPlant, spot, exit: 'dismiss' }, setLeaving, onOpen);
  return (
    <View
      style={{ marginHorizontal: -4 }}
      onLayout={(event) => {
        setWidth(event.nativeEvent.layout.width);
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          columnGap: COLUMN_GAP,
          opacity: Math.min(1, cell),
        }}
      >
        {newestFirst.map((plant, index) => (
          <PlantTile
            key={plant.kind}
            plant={plant}
            isNew={index === 0}
            open={plant.kind === open}
            freshIndex={freshList.indexOf(plant.kind)}
            width={cell}
            onPress={(top) => {
              if (openPlant)
                setLeaving({ plant: openPlant, spot, exit: exitFor(plant.kind === open) });
              placement.anchor(top);
              onOpen(plant.kind === open ? null : plant.kind);
            }}
          />
        ))}
      </View>
      <PopoverLayer
        leaving={leaving}
        openPlant={openPlant}
        spot={spot}
        onMeasure={placement.onMeasure}
        onGone={dropLeaving}
      />
      <View style={{ marginTop: -2, alignItems: 'center' }}>
        <Text variant="footnote" color="mute" size={12.5} leading={16.25}>
          Tap a plant to see what its fibre feeds.
        </Text>
      </View>
    </View>
  );
}
