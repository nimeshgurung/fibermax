import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { Img, staticFile } from 'remotion';
import { guestPose } from './guest-pose.utils';
import { guests, spriteBox, type Guest } from './gut-set.data';

const SOURCE = 1024;

const art = (look: 'grey' | 'lit', sprite: number) =>
  staticFile(`films/never-alone/microbe-${look}-${sprite}.webp`);

function Body({ guest, look, opacity }: { guest: Guest; look: 'grey' | 'lit'; opacity: number }) {
  if (opacity <= 0) return null;
  const [wide] = spriteBox[look][guest.sprite];
  const width = (wide / SOURCE) * guest.unit;
  return (
    <Img
      src={art(look, guest.sprite)}
      style={{
        position: 'absolute',
        left: -width / 2,
        bottom: 0,
        width,
        opacity,
        transform: `scaleX(${guest.side})`,
      }}
    />
  );
}

function Seated({ guest, frame, grade }: { guest: Guest; frame: number; grade: string }) {
  const pose = guestPose(guest, frame);
  if (pose.seen <= 0) return null;
  const shade = guest.unit * 0.42;
  return (
    <div style={{ position: 'absolute', left: pose.x, top: pose.y, opacity: pose.seen }}>
      <div
        style={{
          position: 'absolute',
          left: -shade / 2,
          top: -shade * 0.16,
          width: shade,
          height: shade * 0.24,
          borderRadius: '50%',
          background: `radial-gradient(closest-side, ${withAlpha(fixedColors.black, 0.34)}, ${withAlpha(fixedColors.black, 0)})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          transformOrigin: '50% 100%',
          transform: `rotate(${pose.turn}deg) scale(${pose.wide}, ${pose.tall})`,
          filter: grade,
        }}
      >
        <Body guest={guest} look="grey" opacity={pose.lit >= 1 ? 0 : 1} />
        <Body guest={guest} look="lit" opacity={pose.lit} />
      </div>
    </div>
  );
}

type GuestsProps = { frame: number; grade: string; side: -1 | 1 };

export function Guests({ frame, grade, side }: GuestsProps) {
  return (
    <>
      {guests
        .filter((guest) => guest.side === side)
        .map((guest) => (
          <Seated key={guest.id} guest={guest} frame={frame} grade={grade} />
        ))}
    </>
  );
}
