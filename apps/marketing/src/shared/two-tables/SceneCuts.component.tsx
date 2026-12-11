import type { ComponentType, ReactNode } from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { videoFormat } from '../format';
import { SceneLayerContext, type AnchorProbe } from '../storybook';

type SceneClip = {
  id: string;
  src: string;
  prompt: string;
  ends: 'pose' | 'move';
  anchor?: 'first' | 'last';
};

export type SceneCut = { from: number; Scene: ComponentType<{ frame: number }>; clip?: SceneClip };

type ClippedCut = SceneCut & { clip: SceneClip };

export const SCENE_TAIL = 10;

const CLIP_STYLE =
  'Keep the soft plush felt 3D animation style and the same faces, hair and outfits. The camera stays still. No new people, no text.';

const SHORTEST_CLIP = 4;
const FASTEST = 1.25;

function clipSeconds(length: number): number {
  return Math.max(SHORTEST_CLIP, Math.ceil(length / videoFormat.fps));
}

function clipRate(length: number): number {
  return Math.min(FASTEST, (clipSeconds(length) * videoFormat.fps) / length);
}

export function sceneClip(
  story: string,
  id: string,
  prompt: string,
  shape: Pick<SceneClip, 'ends' | 'anchor'> = { ends: 'pose' },
): SceneClip {
  return { id, src: `films/${story}/clips/${id}.mp4`, prompt: `${prompt} ${CLIP_STYLE}`, ...shape };
}

export type ScenePlate = { cut: ClippedCut; length: number };

type LayerMode = 'clip' | 'plate';

type AnchoredProps = {
  probe: AnchorProbe;
  cut: { clip: SceneClip; length: number };
  mode: LayerMode;
  children: ReactNode;
};

function Anchored({ probe, cut, mode, children }: AnchoredProps) {
  const anchor = probe.view;
  if (!anchor) return children;
  const layer =
    mode === 'plate'
      ? { mode: 'plate' as const, anchor }
      : { mode: 'clip' as const, anchor, src: cut.clip.src, rate: clipRate(cut.length) };
  return <SceneLayerContext value={layer}>{children}</SceneLayerContext>;
}

type LayeredSceneProps = { cut: ClippedCut; frame: number; length: number; mode: LayerMode };

function LayeredScene({ cut, frame, length, mode }: LayeredSceneProps) {
  const probe: AnchorProbe = {};
  const anchorAt = cut.clip.anchor === 'last' ? length - 1 : 0;
  return (
    <AbsoluteFill style={{ visibility: mode === 'plate' ? 'hidden' : 'visible' }}>
      <div style={{ display: 'none' }}>
        <SceneLayerContext value={{ mode: 'probe', probe }}>
          <cut.Scene frame={anchorAt} />
        </SceneLayerContext>
      </div>
      <Anchored probe={probe} cut={{ clip: cut.clip, length }} mode={mode}>
        <cut.Scene frame={frame} />
      </Anchored>
    </AbsoluteFill>
  );
}

type CutSceneProps = { cuts: readonly SceneCut[]; frame: number; end: number };

export function CutScene({ cuts, frame, end }: CutSceneProps) {
  const index = cuts.reduce((last, cut, order) => (frame >= cut.from ? order : last), -1);
  const cut = cuts[index];
  if (!cut) return null;
  const length = (cuts[index + 1]?.from ?? end) - cut.from;
  if (!cut.clip) return <cut.Scene frame={frame - cut.from} />;
  return (
    <Sequence from={cut.from} durationInFrames={length} layout="none">
      <LayeredScene
        cut={{ ...cut, clip: cut.clip }}
        frame={frame - cut.from}
        length={length}
        mode="clip"
      />
    </Sequence>
  );
}

export function platesOf(cuts: readonly SceneCut[], end: number): readonly ScenePlate[] {
  return cuts.flatMap((cut, order) =>
    cut.clip
      ? [{ cut: { ...cut, clip: cut.clip }, length: (cuts[order + 1]?.from ?? end) - cut.from }]
      : [],
  );
}

export function ClipPlate({ plate }: { plate: ScenePlate }) {
  const frame = useCurrentFrame();
  return <LayeredScene cut={plate.cut} frame={frame} length={plate.length} mode="plate" />;
}
