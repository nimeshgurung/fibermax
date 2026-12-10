import { OverlayPlaceholderScreen } from '@/shared/navigation';

export default function AskMaxRoute() {
  return (
    <OverlayPlaceholderScreen
      title="Ask Max anything about fibre"
      actions={[{ label: 'Done', mode: 'back' }]}
    />
  );
}
