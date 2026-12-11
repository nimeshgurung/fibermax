import { span } from '../film';
import { Sprite } from './Sprite.component';
import type { Place, Pose } from './sprite.types';

type PosesProps = { poses: readonly Pose[]; frame: number; at: Place; fade?: number };

export function Poses({ poses, frame, at, fade = 8 }: PosesProps) {
  return (
    <>
      {poses.map((pose, order) => {
        const next = poses.at(order + 1);
        const mine = pose.fade ?? fade;
        const theirs = next?.fade ?? fade;
        const enter = order === 0 ? 1 : span(frame, pose.from, pose.from + mine * 0.6);
        const leave = next ? 1 - span(frame, next.from + theirs * 0.4, next.from + theirs) : 1;
        const opacity = Math.min(enter, leave) * (at.opacity ?? 1);
        if (opacity <= 0) return null;
        return (
          <Sprite key={`${pose.art.src}@${pose.from}`} art={pose.art} at={{ ...at, opacity }} />
        );
      })}
    </>
  );
}
