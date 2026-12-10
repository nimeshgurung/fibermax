import { useCallback, useState } from 'react';

type Offset = { x: number; y: number };

export function useDrag() {
  const [moved, setMoved] = useState<Readonly<Record<string, Offset>>>({});
  const [held, setHeld] = useState('');

  const grab = useCallback(
    (id: string) => (event: React.PointerEvent<HTMLElement>) => {
      const start = moved[id] ?? { x: 0, y: 0 };
      const fromX = event.clientX;
      const fromY = event.clientY;
      const target = event.currentTarget;
      target.setPointerCapture(event.pointerId);
      setHeld(id);
      const move = (next: PointerEvent) => {
        setMoved((all) => ({
          ...all,
          [id]: { x: start.x + next.clientX - fromX, y: start.y + next.clientY - fromY },
        }));
      };
      const drop = () => {
        setHeld('');
        target.removeEventListener('pointermove', move);
        target.removeEventListener('pointerup', drop);
        target.removeEventListener('pointercancel', drop);
      };
      target.addEventListener('pointermove', move);
      target.addEventListener('pointerup', drop);
      target.addEventListener('pointercancel', drop);
    },
    [moved],
  );

  return { moved, held, grab };
}
